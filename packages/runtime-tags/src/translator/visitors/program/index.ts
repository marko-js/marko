import { getFile } from "@marko/compiler/babel-utils";
import { getSupportingFiles } from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";

import { analyzeErrors } from "../../util/analyze-errors";
import { addAssetImport } from "../../util/asset-imports";
import { type Binding, BindingType } from "../../util/bindings";
import {
  allocateIds,
  finalizeReferences,
} from "../../util/finalize-references";
import { generateUid } from "../../util/generate-uid";
import { analyzeRecursiveTags } from "../../util/known-tag";
import {
  validateRuntimeId,
  isOutputHTML,
  isPatch,
} from "../../util/marko-config";
import { finalizeRegistrations } from "../../util/module-registrations";
import { type ParamsTree, exposeParamsTree } from "../../util/params-tree";
import { finalizeReasonsSettled } from "../../util/patch/decisions";
import { isGuardedReason, mapBodyParams } from "../../util/reasons";
import { trackParamsReferences } from "../../util/references";
import { writeBodyStatements } from "../../util/replace-with-statements";
import { getCompatRuntimeFile } from "../../util/runtime";
import { createScopeIdentifiers } from "../../util/scope-read";
import { isSectionRendererElided } from "../../util/section-renderer";
import { ensureBodySection, settleContent } from "../../util/sections";
import { finalizeSetupWork } from "../../util/setup-work";
import {
  linkKnownTagPatchEntries,
  linkPatchFills,
  recordPassedFilledFns,
} from "../../util/shell";
import { solveReasons } from "../../util/solve-reasons";
import type { TemplateVisitor } from "../../util/visitors";
import { compat } from "../tag/dynamic-tag";
import programDOM from "./dom";
import programHTML from "./html";
import { preAnalyze } from "./pre-analyze";

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    /** Client code reads something of its own after resume (a section, or a
     * renderer it registers, what a flush seeds or fills), so a page bundles it. */
    hasResumes?: boolean;
    /** What the template reads of its params (its input is the first), the
     * contract its callers keep. */
    paramsTree?: ParamsTree;
    /** The names every compile of the template exports its parts under. */
    exportNames?: {
      template: string;
      walks: string;
      setup: string;
      /** The signal of each of the template's param bindings, a property of
       * one included. */
      params: Map<Binding, string>;
      /** The `_dynamic_tag_content` signal of each binding read only as the
       * whole name of a name-only dynamic tag. */
      directContent: Map<Binding, string>;
    };
    styleFile?: string;
  }
}

export default {
  transform: {
    exit: preAnalyze,
  },
  analyze: {
    enter(program) {
      ensureBodySection(program);
      trackParamsReferences(program, BindingType.param);

      const programExtra = program.node.extra;
      const inputBinding = program.node.params![0].extra?.binding;
      if (inputBinding) {
        inputBinding.nullable = false;
      }

      // TODO: make any exports undefined if they are noops/empty
      programExtra.exportNames = {
        template: generateUid("template"),
        walks: generateUid("walks"),
        setup: generateUid("setup"),
        params: new Map(),
        directContent: new Map(),
      };

      // Resolve any colocated style file (eg `template.style.css`) once so the
      // dom output and the page entry builder can both link it in.
      const { style } = getSupportingFiles(
        getFile().opts.filename,
        ["style"],
        "tags",
      );
      if (style) {
        const styleFile = `./${style}`;
        programExtra.styleFile = styleFile;
        addAssetImport(styleFile);
      }
    },

    exit(program) {
      // Analyze failures were already reported as diagnostics and their tags
      // skipped, so skip finalization work that assumes an error-free template.
      if (!analyzeErrors.enabled()) {
        settleContent(program);
        analyzeRecursiveTags();
        const intersectionsBySection = finalizeReferences();
        solveReasons(intersectionsBySection);
        finalizeRegistrations();
        allocateIds(intersectionsBySection);
        const programExtra = program.node.extra;
        const paramsBinding = programExtra.binding;
        if (paramsBinding && !paramsBinding.pruned) {
          programExtra.paramsTree = exposeParamsTree(paramsBinding);
        }

        const section = programExtra.section!;

        // Anything revived or unconditionally registered against this module
        // has to reach the client on its own.
        programExtra.hasResumes = programExtra.sections!.some(
          (childSection) => {
            const reason = mapBodyParams(childSection, childSection.reason);
            return !!(
              (reason && !isGuardedReason(reason)) ||
              (childSection !== section &&
                !isSectionRendererElided(childSection) &&
                childSection.rendererReason)
            );
          },
        );

        // A template with no setup work lets its callers skip its setup export
        // (checked when this template translates).
        finalizeSetupWork();
        // What a page with this module links, once reasons and setup work settle:
        // the runtime features its patches apply through.
        if (isPatch()) {
          recordPassedFilledFns();
          finalizeReasonsSettled();
          linkPatchFills();
          linkKnownTagPatchEntries();
        }
      }
    },
  },
  translate: {
    enter(program) {
      createScopeIdentifiers();
      validateRuntimeId();
      if (isOutputHTML()) {
        programHTML.translate.enter();
      } else {
        programDOM.translate.enter(program);
      }
    },
    exit(program) {
      writeBodyStatements(program.node);
      if (isOutputHTML()) {
        programHTML.translate.exit(program);
      } else {
        programDOM.translate.exit(program);
      }

      // The output is built: its section states go, or the cached analysis keeps them.
      for (const section of program.node.extra.sections!) {
        section.outputStates = undefined;
      }

      if (compat.enabled()) {
        const compatFile = getCompatRuntimeFile();
        const body: [undefined | t.Statement, ...t.Statement[]] = [undefined];

        for (const child of program.node.body) {
          if (
            child.type === "ImportDeclaration" &&
            child.source.value === compatFile
          ) {
            body[0] = child;
          } else {
            body.push(child);
          }
        }

        body[0] ??= t.importDeclaration([], t.stringLiteral(compatFile));
        program.node.body = body as t.Statement[];
      }
    },
  },
} satisfies TemplateVisitor<t.Program>;
