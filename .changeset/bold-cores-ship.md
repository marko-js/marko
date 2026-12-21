---
"@marko/compiler": minor
---

Use `@marko/compiler/project` to resolve tags, type imports and watch dependencies without loading Babel. Pass the same project to `new Compiler(project, options)` from `@marko/compiler/core` to share discovery and invalidation. A standalone compiler creates a project available through `compiler.project`.

Compile templates and entries with `compile` or `compileSync`. Both emit ES modules by default. Pass `{ modules: "cjs" }` per call for CommonJS. Results include diagnostics, dependencies, generated files, side-effect imports and browser entries. Cache generated files with their importer and use `resolveVirtualFile` to match requests to them. A `CompileError` carries diagnostics and the dependencies available at failure.

Tools can call `analyze` for every problem in a template without translating it, `migrate` to print it with chosen fixes applied, and `stripTypes` to print it without its TypeScript. A lookup's tags say whether hooks compile them. A `source` output that strips types now fails on a part that does not parse, where it printed that part with its types.

Update the compiler and translators together. Older translators import the removed `@marko/compiler/modules` entry. The legacy compiler no longer selects `@marko/translator-interop-class-tags` automatically. Use the built-in `marko/translator` for projects that mix Class and Tags. Browser integrations can pass `fileSystem` and a loaded `translator` to `Project` or `Compiler`.

The core entry leaves out the Babel transform in Node and the browser. Import AST builders from `@marko/compiler/types`. The legacy compiler keeps its metadata lists and component path. Use the core result’s `dependencies` to track template reads. Tag hooks should use compiler files and Babel paths only during the pass that supplied them. The compiler releases their private state when analysis or translation ends. `file.markoOpts` is typed as the options all outputs share. Hooks that read `output`, `modules` or `meta` from it still receive them from the legacy compiler but must cast to type-check. During translation, read the current output’s options with `getOutputOptions()` from `@marko/compiler/internal/translator`.

A project resolves its translator from its root package, preferring `marko/translator` when the package depends on Marko. Configure additional definitions through `taglibs`. Global registration and exclusions apply only to the legacy API. Use `forEachDependency` to visit a project lookup’s dependencies. Installed modules are considered stable until an install. Report one by passing its lockfile, or a path inside an installed package, to `invalidate`, or let `revalidate` find it. Use `getInstallStatePaths(root)` to include project and workspace installs in persistent cache keys.
