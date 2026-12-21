import path from "path";

import type { EntryBuilder } from "@marko/compiler/internal/translator";
import type * as t from "@marko/compiler/types";

import type { Translator as TaglibTranslator } from "../taglib/lookup";
import { cwd, load, resolve } from "./environment";

/** A visitor, or several to merge. */
export type Visitors = t.Visitor | t.Visitor[];

/** A translator module, as the compiler reads it (`AGENTS.md` › Translator contract). */
export interface Translator extends TaglibTranslator {
  /** Its visitors; one it doesn't export comes from its `load`, on a compile's first read. */
  translate?: t.Visitor;
  entry?: EntryBuilder;
  transform?: t.Visitor;
  analyze?: Visitors;
  preferAPI?: "tags" | "class";
  getRuntimeEntryFiles?(
    output: string,
    optimize: boolean,
    patches?: boolean,
  ): string[];
  /** Its LLM syntax reference: relative to its module, then, once loaded, to the cwd. */
  cheatsheet?: string;
}

const cache: Record<string, Translator> = {};

/**
 * The translator a config names: a module id (resolved from `from`, the process package by default)
 * or the module itself. Callers check what they need.
 */
export default function tryLoadTranslator(
  requested: unknown,
  from?: string,
): Translator | undefined {
  if (typeof requested === "string") {
    const key = from ? `${from}\0${requested}` : requested;
    let translator = cache[key];
    if (!translator) {
      const file = resolve(requested, from);
      translator = load(file) as Translator;
      // The translator declares its LLM cheat sheet relative to its own module;
      // resolve it to a cwd-relative path an agent can read directly. Copy the
      // translator since it may be a frozen ESM namespace.
      if (typeof translator.cheatsheet === "string") {
        translator = {
          ...translator,
          cheatsheet: path.relative(
            cwd,
            path.resolve(path.dirname(file), translator.cheatsheet),
          ),
        };
      }
      cache[key] = translator;
    }
    return translator;
  }

  return requested as Translator | undefined;
}

/** Load a translator hook on first use. */
export function translatorHook<
  K extends "transform" | "analyze" | "translate" | "entry",
>(translator: Translator, kind: K): Translator[K] {
  return translator[kind] ?? (translator.load?.(kind) as Translator[K]);
}
