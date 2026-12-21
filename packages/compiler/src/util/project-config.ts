import type { FileSystem, Project } from "../project";
import type { Stamp } from "../taglib/dependencies";
import type { Translator } from "./try-load-translator";

export const projects = new WeakMap<
  Project,
  {
    root: string;
    idRoot: string;
    translator: Translator;
    requested: unknown;
    fileSystem: FileSystem;
    /** What an install writes, by path, as each was when the project last started over. */
    install: Map<string, Stamp | undefined> | undefined;
    // Compilers can be shorter lived than their project.
    analyses: Set<WeakRef<Map<string, unknown>>>;
  }
>();
