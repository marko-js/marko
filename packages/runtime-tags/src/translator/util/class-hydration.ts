import type { TemplateFile } from "@marko/compiler/babel-utils";
import { getAnalyzedFiles } from "@marko/compiler/internal/translator";

import * as ClassHydration from "../visitors/tag/constants/class-hydration";

const modes = new WeakMap<TemplateFile, ClassHydration.Value>();

// The Tags parent supplies a component's inputs and resumes any Tags
// descendants across the Class boundary. Class descendants hydrate themselves.
export function hasClassResume(
  file: TemplateFile,
  children: Map<string, boolean>,
) {
  for (const child of getAnalyzedFiles(file)) {
    if (!child) continue;
    const input = children.get(child.filename);
    if (input === undefined) continue;
    const mode = getClassHydration(child);
    if (mode === ClassHydration.Tags || (input && mode === ClassHydration.Self))
      return true;
  }
  return false;
}

// Only query the completed graph. A back edge can reach a template before
// analysis has visited the tag that makes it interactive.
export function getClassHydration(file: TemplateFile) {
  if (file.ast.program.extra?.isClassComponent) return ClassHydration.Self;
  const cached = modes.get(file);
  if (cached !== undefined) return cached;
  const mode = descendantHydration(file);
  modes.set(file, mode);
  return mode;
}

function descendantHydration(file: TemplateFile): ClassHydration.Value {
  const pending = new Set([file]);
  let mode: ClassHydration.Value = ClassHydration.None;
  for (const parent of pending) {
    const inputs = parent.ast.program.extra?.classTags;
    for (const child of getAnalyzedFiles(parent)) {
      if (!child) continue;
      const extra = child.ast.program.extra!;
      if (extra.isClassComponent) {
        if (inputs?.get(child.filename)) return ClassHydration.Tags;
        mode = ClassHydration.Descendant;
      } else if (extra.isInteractive) {
        return ClassHydration.Tags;
      } else {
        pending.add(child);
      }
    }
  }
  return mode;
}
