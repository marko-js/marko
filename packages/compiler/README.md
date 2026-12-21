# @marko/compiler

Use `@marko/compiler/project` for tag discovery and change tracking. Load `@marko/compiler/core` to compile templates. Install the matching Marko runtime and compiler together.

## Share discovery

```js
import { Project, forEachDependency } from "@marko/compiler/project";

const project = new Project();
const lookup = project.lookup("src");
const card = lookup.get("card");
const request = lookup.importFor("src/page.marko", "card");
const digest = lookup.digest;
forEachDependency(lookup.dependencies, (path, kind) => watch(path, kind));
```

By default, paths resolve from the working directory when the compiler loads. Starting there, the project searches upward for the nearest `package.json`. All template IDs are relative to its directory, or to the working directory if no package is found. Pass the same `root` to `new Project({ root })` in server and browser builds to set the base for both paths and IDs.

A lookup resolves names where they were declared. The first argument to `importFor` is the file emitting the import, which may be elsewhere. The default kind, `"value"`, gives the runtime import. Pass `"type"` to prefer the tag’s type declaration. The lookup exposes read-only tag records, including definition paths and parser options. Read `lookup.error` for configuration failures.

Use the lookup for the template’s directory to choose its API. The translator or directory can require the Tags API. Otherwise, inspect the syntax in your existing parse and fall back to the directory’s preference for ambiguous templates.

```js
const api = lookup.forceAPI ?? detectSyntax(parsed) ?? lookup.fallbackAPI;
```

Neither property reads or parses template source. The compiler still checks for conflicting syntax when the path requires the Tags API.

Discovery is lazy. Read the tags or digest before collecting watch paths. The digest describes discovery within a fixed project configuration. To fingerprint several folders, pair each directory relative to the project root with its lookup digest in a stable order. When walking a tree, start at its root and include directories containing any entry in `project.discoveryNames`. Other directories inherit their parent’s discovery digest. For API selection, always call `project.lookup` with the template’s own directory, even when that digest is shared. Share a single `WeakSet` across calls to `forEachDependency` to visit common ancestors once. A persistent tool should also key its cache by directory, tool version, inline configuration and any translator it supplies directly. Watch files, missing paths and directories for changes.

### Installed packages and persistent caches

By default, `lookup.digest` scans tag directories in installed packages. Set `immutablePackages: true` to use the package version, installation path and taglib configuration instead. This skips directory listings inside versioned packages in `node_modules`. Project tags, unversioned packages and linked definitions outside `node_modules` are still scanned.

Enable this only when your cache key changes with the installed tags. For example, a patch that adds a tag without changing the package version can leave the digest unchanged. Use `getInstallStatePaths(root)` from `@marko/compiler/project` to find lockfiles and install records at and above the project. The search stops before an ancestor home directory. If your workspace is rooted there, include the paths from `getInstallStatePaths(home)` too. Hash their contents in the host and watch missing paths for creation. Include patch inputs if the lockfile doesn't cover them.

The project keeps no record of individual files inside `node_modules`, so an install is reported as one: pass its lockfile, or any path inside an installed package, to `invalidate`, and every template is affected. `revalidate` looks for an install itself, by the lockfiles and package manager state `getInstallStatePaths` lists. For linked packages, report changes using the real paths from `forEachDependency`.

## Compile

```js
import { Compiler, resolveVirtualFile } from "@marko/compiler/core";

const compiler = new Compiler(project, { sourceMaps: true });
const html = await compiler.compile("src/page.marko", { output: "html" });
const dom = await compiler.compile("src/page.marko", { output: "dom" });

const files = new Map(dom.files.map((file) => [file.id, file]));

function load(request, importer) {
  const resolved = resolveVirtualFile(request, importer);
  if (!resolved) return;
  const file = files.get(resolved.id);
  if (!file) throw new Error(`Missing generated module ${resolved.id}`);
  return file;
}
```

Use the same installation of `@marko/compiler` for a project and its compilers. For a standalone build use `new Compiler({ root, sourceMaps: true })`. Its project is available as `compiler.project`. Use one `Compiler` for the server and browser outputs of a build. It shares analysis across HTML, DOM, entry points, hot reload and module formats, so both outputs handle import cycles the same way. Separate compilers sharing a project keep their own analysis and generated files.

Both `compile` and `compileSync` emit ES modules by default. Pass `{ modules: "cjs" }` on a compile call to emit CommonJS for that output and its generated scripts. The next call defaults to ES modules again.

Both methods currently use a synchronous filesystem. Prefer `compile` whenever the host can await it. Use `compileSync` for synchronous hosts such as a CommonJS require hook. Features requiring asynchronous host work will require `compile`.

Supply `source` to override the root template for one call. When another template imports that file it reads through the project's file system. To share edits across calls, supply a `fileSystem` that reflects those edits and report changed paths to `project.invalidate`.

## Tools

```js
const { diagnostics } = await compiler.analyze("src/page.marko", { source });
const fixed = await compiler.migrate("src/page.marko", {
  source,
  applyFixes: new Map([[0, undefined]]),
});
const shipped = await compiler.stripTypes("src/page.marko");
```

`analyze` runs every phase before translation and resolves with each problem it finds, errors included, so an editor can report them together. A problem that analysis throws comes back alone, as does a plugin that fails to load. Its analyses are separate from those of `compile` and follow the same project changes.

A diagnostic's `fix` is `true` when it has an automatic fix, or describes the choice it needs. `migrate` prints the template as Marko source with every automatic fix applied. Pass `applyFixes` to apply only some, each keyed by its diagnostic's index with the value chosen. The indexes match those of `analyze` for the same source. Parts that do not parse print as written.

`stripTypes` prints the template as Marko source with its TypeScript removed and nothing migrated, as a package ships it. It rejects when a part does not parse. Pass `rewriteRelativeImportExtensions` to point relative imports of TypeScript files at the JavaScript emitted for them, as TypeScript's option of that name does.

## Bundler integrations

A result includes every generated module its code imports, even through other generated modules. An ordinary template import has its own compile result. Cache the files with the code and restore both on a cache hit. If the files are missing, rerun the original transform with the same input and options. A page can cause lazy modules to be generated beside a child whose own compile would never request them.

Invalidate generated modules when their producing transform changes. If the host caches each module independently, give each generated module the producer's dependencies. A change to a descendant can affect its code while its ID stays the same.

Use `optimize: true` for IDs based on template paths. For shorter IDs, pass `optimize: { knownTemplates }` with a fixed list of absolute template paths. The list position determines each known template’s ID, and analysis assigns registration indexes within the template. Include the ordered list in persistent cache keys.

The compiler emits `<relative template path>?marko-virtual=<suffix>`, for example `./card.marko?marko-virtual=.module.css`. Within a compiler configuration and source revision, producers sharing an ID must agree on its contents.

Use `resolveVirtualFile(request, importer)` with the absolute path of the importing module, or pass an absolute ID directly. Extra query parameters are ignored. The returned `id` indexes the files, `owner` is the declaring template, and `filename` is the logical filename for loader rules. `isVirtualFile` also recognizes a resource query alone. A bundler can assign its own IDs. Keep relative imports and asset URLs based at the owner and scope the cache to one compiler configuration. When replacing a result, keep any files other results still use.

Handle a missing generated module before the host falls back to reading the template as JavaScript or CSS. A dependency optimizer that externalizes inline styles from DOM builds can recover them by compiling the owner with the same DOM options and source. For generated scripts, replay the producing transform or report the missing module.

Use each module’s `sideEffectImports` to preserve imports made for their effects when tree shaking. A generated module omits this list when empty. Resolve these requests from the module that imports them.

Results and template errors carry dependencies. File system and option errors can propagate directly. `forEachDependency` includes the reads of loaded templates, even on cache hits. A path can appear in multiple templates. Report additions, edits and removals with `await project.invalidate(paths)` to get the affected templates. Report each change once per project and share the returned list across consumers. Both methods take effect synchronously for every attached compiler, before the returned promise settles. Obtain a new lookup after a change. Without a watcher use `project.revalidate()`. Report an install by its lockfile, or let `revalidate` find it. Construct a new project to select a different translator. If an install replaces a translator at the same module request, restart the worker so Node loads the new code.

## Existing integrations

The [compiler reference](https://markojs.com/docs/reference/compiler) covers the Node API exported by `@marko/compiler`, including Babel configuration and error recovery. Existing browser integrations can keep using the Babel transform. For a smaller bundle, use `@marko/compiler/core` with a translator module and a synchronous virtual filesystem.
