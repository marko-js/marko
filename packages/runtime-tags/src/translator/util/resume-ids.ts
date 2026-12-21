import {
  getFile,
  getProgram,
  getTemplateId,
} from "@marko/compiler/babel-utils";
import { isTranslating } from "@marko/compiler/internal/translator";
import type * as t from "@marko/compiler/types";

import type { Binding, ReferencedBindings } from "./bindings";
import { isPatch } from "./marko-config";
import { forEach, mapToString, some } from "./optional";
import {
  getCanonicalExpr,
  type GlobalSignal,
  getReferencedBindings,
  hasResumableWriter,
} from "./references";
import { isDynamicClosure, type Section } from "./sections";
import { getSignalBindings, shipsClosureScopes } from "./signals";
import { createAnalysisCounter, createAnalysisMap } from "./state";
import { isChildScopeResumed } from "./write-guard";

const registrations = createAnalysisCounter();

export function allocateRegistrationId(
  kind: string,
  detail?: ReferencedBindings | string,
) {
  if (isTranslating()) {
    throw new Error("Registration ids must be allocated during analysis.");
  }
  const index = registrations.next();
  const { filename, markoOpts, metadata } = getFile();
  if (markoOpts.optimize) return getTemplateId(markoOpts, filename, index);

  const name =
    typeof detail === "string" ? detail : mapToString(detail, "+", bindingName);
  return `${metadata.marko.id}/${kind}${name ? "/" + name : ""}#${index}`;
}

function bindingName(binding: Binding) {
  return binding.originalName ?? binding.name;
}

const effects = createAnalysisMap<Section, (t.NodeExtra | undefined)[]>();

function createEffects(): (t.NodeExtra | undefined)[] {
  return [];
}

export function trackEffect(section: Section, expr?: t.NodeExtra) {
  if (expr) expr.isEffect = true;
  effects.ensure(section, createEffects).push(expr);
}

// The section's binding ids and write reasons have settled by this point.
export function allocateSectionResumeIds(section: Section) {
  if (section.dropped) return;

  forEach(section.returnedVars, allocateVarId);

  if (section.parent && !section.branch) {
    section.contentId = allocateRegistrationId("content");
  }

  const exprs = effects.get(section);
  if (exprs) {
    getProgram().node.extra.isInteractive = true;
    // Effects on the same signal share a single registration.
    const ids = (section.effectIds = new Map<
      ReferencedBindings | GlobalSignal,
      string
    >());
    for (let i = exprs.length; i--;) {
      const expr = exprs[i];
      const refs = getSignalBindings(section, getReferencedBindings(expr));
      const global = expr && getCanonicalExpr(expr).globalSignal;
      const key = global || refs;
      if (!ids.has(key)) {
        ids.set(key, allocateRegistrationId("effect", refs));
      }
    }
  }

  forEach(section.referencedClosures, allocateSubscribeId, section);
}

function allocateSubscribeId(closure: Binding, section: Section) {
  const { sources } = closure;
  if (
    sources &&
    isDynamicClosure(section, closure) &&
    (!sources.state || some(sources.state, hasResumableWriter)) &&
    (!isPatch() || shipsClosureScopes(closure))
  ) {
    registerSubscriber(section, closure);
  }
}

export function registerSubscriber(section: Section, closure: Binding) {
  (section.subscribeIds ??= new Map()).set(
    closure,
    allocateRegistrationId("subscribe", closure),
  );
}

function allocateVarId(binding: Binding) {
  const returned = binding.returnedBy!;
  if (
    returned.section
      ? isChildScopeResumed(returned.scope)
      : !binding.pruned || binding.assignments
  ) {
    returned.id = allocateRegistrationId("var", binding);
  }
}
