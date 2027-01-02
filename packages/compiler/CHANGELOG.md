# Change Log

## 5.49.1

### Patch Changes

- [#4888](https://github.com/marko-js/marko/pull/4888) [`16665f4`](https://github.com/marko-js/marko/commit/16665f49357916aabd14c571fa7e17c924143d69) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update `resolve-sync` to 2.0, which publishes only ES modules.

## 5.49.0

### Minor Changes

- [#4881](https://github.com/marko-js/marko/pull/4881) [`efe45fb`](https://github.com/marko-js/marko/commit/efe45fb97e15af046f48bb4e30e48ac0a1deca0e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the experimental `patches` compiler option for persisted pages. Enable it in Marko Run to update the current page as the server streams a navigation or form response. Components that stay on the page keep their state, focus and event handlers. A submitted form resets when its content arrives. Uncontrolled fields take the new defaults and controlled fields follow their bound values.
  
  Use Marko Run with Tags API templates to try this feature. Patch builds reject Class API templates and legacy taglib renderers. The integration entry points `@marko/runtime-tags/dom/patch` and `@marko/runtime-tags/html/patch` may change in any release during the experiment.
  
  Rebuild the server and client together, even with patches disabled. The compiler now percent-encodes `=` and `!` in template IDs because they delimit entries in the patch protocol. This affects paths containing either character and the optimized IDs derived from them.

## 5.48.1

### Patch Changes

- [#4879](https://github.com/marko-js/marko/pull/4879) [`306a681`](https://github.com/marko-js/marko/commit/306a681854272c33b29c08610a15fee679be5f13) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Provide `file.scope` to tag hooks compiled through `@marko/compiler/core`, as Babel does. `importDefault` and `importNamed` from `@marko/babel-utils` before 6.6.4 read it, so tags using them failed to compile with `@marko/vite` 7 and `@marko/webpack` 11.

## 5.48.0

### Minor Changes

- [#4877](https://github.com/marko-js/marko/pull/4877) [`dfdb0f0`](https://github.com/marko-js/marko/commit/dfdb0f0a2c7e30c022ec1cbd153bb2c6e734c3a8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - With the `Project` and `Compiler` APIs, which the latest Vite, webpack, Rollup, Jest and Lasso integrations use, a tag in a tag directory is always named by its own directory. `name` in its `marko-tag.json` can no longer rename it: rename the directory instead, as the error for using such a tag says. The older `taglib` API still renames tags.
  
  Looking up a tag by name no longer reads the `marko-tag.json` of every other tag, which about halves the time it takes in an app with large component libraries. A copy left beside a Class API tag, such as `marko-tag.json.bak`, is no longer read as its definition.

## 5.47.2

### Patch Changes

- [#4875](https://github.com/marko-js/marko/pull/4875) [`735e319`](https://github.com/marko-js/marko/commit/735e3195942265962ecf991885e8840b3e2e420a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Set `file.opts.sourceFileName` for the templates that tags load as well, so one that uses `@marko-tags/context` compiles as part of another.

## 5.47.1

### Patch Changes

- [#4874](https://github.com/marko-js/marko/pull/4874) [`c4b1b79`](https://github.com/marko-js/marko/commit/c4b1b79e4071a46e141166ad0c8d7ce331cbab3a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Set `file.opts.sourceFileName` for a tag's transformer again. Without it, templates using `<context>` from `@marko-tags/context` failed to compile.

- [#4865](https://github.com/marko-js/marko/pull/4865) [`91fd9c5`](https://github.com/marko-js/marko/commit/91fd9c51c3b8ad3b171dcb413d79c54daae66fa5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report Class API component modules as side-effect imports so tree-shaking bundlers keep the effects of their imports.

## 5.47.0

### Minor Changes

- [#4869](https://github.com/marko-js/marko/pull/4869) [`1f5f75f`](https://github.com/marko-js/marko/commit/1f5f75f7e09a8fade10505d1f8631d9df40562e7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let a tag library give a function as the `code` of a dependency it adds to a template's metadata. It is called with the module format (`modules`) of each output, which is not known yet when `@marko/compiler/core` migrates a template.

## 5.46.0

### Minor Changes

- [#4848](https://github.com/marko-js/marko/pull/4848) [`b5f4fa7`](https://github.com/marko-js/marko/commit/b5f4fa71f45c333b6626e407d4e079a990812d98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use `@marko/compiler/project` to resolve tags, type imports and watch dependencies without loading Babel. Pass the same project to `new Compiler(project, options)` from `@marko/compiler/core` to share discovery and invalidation. A standalone compiler creates a project available through `compiler.project`.
  
  Compile templates and entries with `compile` or `compileSync`. Both emit ES modules by default. Pass `{ modules: "cjs" }` per call for CommonJS. Results include diagnostics, dependencies, generated files, side-effect imports and browser entries. Cache generated files with their importer and use `resolveVirtualFile` to match requests to them. A `CompileError` carries diagnostics and the dependencies available at failure.
  
  Tools can call `analyze` for every problem in a template without translating it, `migrate` to print it with chosen fixes applied, and `stripTypes` to print it without its TypeScript. A lookup's tags say whether hooks compile them. A `source` output that strips types now fails on a part that does not parse, where it printed that part with its types.
  
  Update the compiler and translators together. Older translators import the removed `@marko/compiler/modules` entry. The legacy compiler no longer selects `@marko/translator-interop-class-tags` automatically. Use the built-in `marko/translator` for projects that mix Class and Tags. Browser integrations can pass `fileSystem` and a loaded `translator` to `Project` or `Compiler`.
  
  The core entry leaves out the Babel transform in Node and the browser. Import AST builders from `@marko/compiler/types`. The legacy compiler keeps its metadata lists and component path. Use the core result’s `dependencies` to track template reads. Tag hooks should use compiler files and Babel paths only during the pass that supplied them. The compiler releases their private state when analysis or translation ends. `file.markoOpts` is typed as the options all outputs share. Hooks that read `output`, `modules` or `meta` from it still receive them from the legacy compiler but must cast to type-check. During translation, read the current output’s options with `getOutputOptions()` from `@marko/compiler/internal/translator`.
  
  A project resolves its translator from its root package, preferring `marko/translator` when the package depends on Marko. Configure additional definitions through `taglibs`. Global registration and exclusions apply only to the legacy API. Use `forEachDependency` to visit a project lookup’s dependencies. Installed modules are considered stable until an install. Report one by passing its lockfile, or a path inside an installed package, to `invalidate`, or let `revalidate` find it. Use `getInstallStatePaths(root)` to include project and workspace installs in persistent cache keys.

### Patch Changes

- [#4848](https://github.com/marko-js/marko/pull/4848) [`b5f4fa7`](https://github.com/marko-js/marko/commit/b5f4fa71f45c333b6626e407d4e079a990812d98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve competing tags in group name order so a running dev server and a fresh build choose the same template. A tag renamed in `marko-tag.json` no longer hides the tags inside a group of the same name. When several Class API entries differ only by extension, the first filename in sorted order wins.

- [#4862](https://github.com/marko-js/marko/pull/4862) [`9cf97fe`](https://github.com/marko-js/marko/commit/9cf97fefd5345db138255fbcbf5d9e3077dafb56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep tag discovery and supporting files current across out-of-order watcher events and interrupted installs. Include discovered Class hooks in lookup digests and avoid invalidating unchanged templates supplied as source.

## 5.45.0

### Minor Changes

- [#4842](https://github.com/marko-js/marko/pull/4842) [`0ff3139`](https://github.com/marko-js/marko/commit/0ff313957b15332d9f5710d1ea0db7cdfe0b0718) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose the Marko AST builders and types from `@marko/compiler/types` and use that entry in both translators.

- [#4852](https://github.com/marko-js/marko/pull/4852) [`f8a081e`](https://github.com/marko-js/marko/commit/f8a081ece706dd26e556c8944917312c7e429dea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Removed the `getTemplateId` compiler option. Remove the callback from compiler configuration and use `meta.id` from the compile result. For compact IDs, pass the same ordered `optimizeKnownTemplates` list to both optimized builds.
  
  The Tags translator now numbers registrations during analysis so independent HTML and browser builds agree. The `getTemplateId(config, request, index?)` helper in `@marko/compiler/babel-utils` now accepts an optional numeric index. Replace a boolean first argument with `{ optimize }` and string registration keys with zero-based indexes assigned by the translator per template. Upgrade the compiler and Tags translator together and rebuild both outputs.
  
  An empty `<@catch/>` now handles client errors after resume even when the browser bundle omits the original try body.

### Patch Changes

- [#4841](https://github.com/marko-js/marko/pull/4841) [`8d736d7`](https://github.com/marko-js/marko/commit/8d736d7b3e8062b63892105f6271a6cbd1b5184a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect cache reuse when different templates share an optimized ID. Compiling a template inside a plugin now preserves the outer compile’s options, and clearing the cache in a hook no longer hides the original translation error.

- [#4850](https://github.com/marko-js/marko/pull/4850) [`d071c32`](https://github.com/marko-js/marko/commit/d071c324f3836508cac7523d73b56c9cc671cad2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let Rolldown 1.5 drop embed support from client bundles when a page has no embeds. Update the compiler’s bundled Babel 7 packages and the dependencies `magic-string`, `csstype` and `minimatch`.

## 5.44.1

### Patch Changes

- [#4796](https://github.com/marko-js/marko/pull/4796) [`956bb61`](https://github.com/marko-js/marko/commit/956bb61c7f468fbe33f6ead8ec04fe65683b60c0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - With `modules: "cjs"`, write `exports.__esModule = true` only when the template has an export, as Babel did, so a hydrate entry no longer writes to `exports`.

## 5.44.0

### Minor Changes

- [#4782](https://github.com/marko-js/marko/pull/4782) [`f019ff6`](https://github.com/marko-js/marko/commit/f019ff6fa1de68b624bc3240722dcbc2603412cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Types are stripped in one pass over the template rather than by Babel's TypeScript plugin, which is no longer bundled. Enums, namespaces and parameter properties compile natively. Enums now compile in `static`, `server`, `client` and `$` statements too, as namespaces did. Reads of an enum's constant members are inlined, a regular enum's as a `const enum`'s, and template content reads a `server` or `client` statement's enum as each output does; a regular enum keeps its object for other uses, and a `const enum` is removed once every member folds and every read is inlined, else is a plain object, as an exported one is. An exported namespace is initialized when the module loads rather than on its first render, and an enum or namespace a namespace exports adds to the one an earlier declaration of that namespace exported.
  
  A statement's import of types alone is kept for its module's effects, as an import at the template's root already was (`verbatimModuleSyntax`). A local `export` of a type a statement declares is removed, a statement left empty by stripping is removed rather than printed as `static {}`, and comments on removed type declarations are dropped. `import … =` and `export =` are compile errors (`import type … =` is stripped), as is an enum or namespace a taglib migrator adds to a template whose source declares none.

- [#4782](https://github.com/marko-js/marko/pull/4782) [`f019ff6`](https://github.com/marko-js/marko/commit/f019ff6fa1de68b624bc3240722dcbc2603412cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `modules: "cjs"` output is converted by the compiler itself instead of Babel's CommonJS module transform, which is no longer bundled. As Babel's loose mode did, each export is a plain property assigned where it is declared (functions before anything is required, re-exports when their module is required) and again after each write to its binding. Imports read through their module, with interop for CommonJS modules without `__esModule`. A CommonJS compile skips Babel's extra traversals and, without project Babel plugins, the scope crawl after translating; project Babel plugins' visitors still run on the ES module first, and their `post` hooks after the conversion, as with Babel's transform. A binding named `exports` or `require` anywhere, or `module`, `__filename` or `__dirname` at the top level, a write to an import, an export named `__esModule`, and `stripTypes: false`, are compile errors with CommonJS output.

### Patch Changes

- [#4789](https://github.com/marko-js/marko/pull/4789) [`bc5b704`](https://github.com/marko-js/marko/commit/bc5b7040c0d74312141a3ed300e5b30591f2c4ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The compile cache keeps a small record of each template instead of the whole Babel file it was analyzed as, and Babel's path and scope caches are cleared whenever no compile is running. A long-running process such as a dev server kept both for every compile, which used more memory and made each full garbage collection slower. `loadFileForTag` and `loadFileForImport` from `@marko/compiler/babel-utils` now return that record, which has no `path`, `scope` or `hub`: only the template's `filename`, `code`, `ast` and `metadata`, and whether it is still `analyzing`. Upgrade `marko` and `@marko/runtime-tags` together with `@marko/compiler`, as earlier versions of them read the Babel file.
  
  A template one compile loads through another, such as by following a re-export, now always reads the file system of that compile, not that of an earlier compile sharing its cache. A template whose translate throws is analyzed again on its next compile, so that compile reads nothing the failed one left on the cached analysis.

- [#4780](https://github.com/marko-js/marko/pull/4780) [`19d3136`](https://github.com/marko-js/marko/commit/19d31365957b1786d755f7e8017c187cd7143f3b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The builders, validators and definitions `types` exports are plain properties rather than getters, two deep for builders such as `identifier`, so reading one calls nothing and the compiler loads faster.

## 5.43.6

### Patch Changes

- [#4755](https://github.com/marko-js/marko/pull/4755) [`7257bdc`](https://github.com/marko-js/marko/commit/7257bdc2e7eedc2e1f6e0bc7d53f83d997e69dbe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Port the compiler's remaining sources to TypeScript. Compiled output and published types are unchanged; `isNativeTag` now always returns a boolean, as its type declares.

- [#4755](https://github.com/marko-js/marko/pull/4755) [`7257bdc`](https://github.com/marko-js/marko/commit/7257bdc2e7eedc2e1f6e0bc7d53f83d997e69dbe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Template literals the compiler builds (from class shorthands, interpolated tag names and `normalizeTemplateString`) mark their last element as the tail.

- [#4754](https://github.com/marko-js/marko/pull/4754) [`7c37c20`](https://github.com/marko-js/marko/commit/7c37c2016b849260c683813c6f35acf2b70b7246) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove the unused `pluginSyntaxTypeScript` export from `@marko/compiler/internal/babel`; `pluginTransformTypeScript` still includes the syntax plugin it needs.

## 5.43.5

### Patch Changes

- [#4716](https://github.com/marko-js/marko/pull/4716) [`bbd8075`](https://github.com/marko-js/marko/commit/bbd8075179f7bb2e44c33f74cc4b14d26bce70e4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A file being translated keeps the templates its analysis loaded apart from those its translate loads.

- [#4720](https://github.com/marko-js/marko/pull/4720) [`732f283`](https://github.com/marko-js/marko/commit/732f283d1ce1d3aba2778cd9b86344b24a8df8ef) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix every compile throwing `Cannot read properties of undefined (reading 'findConfigFile')` when the app depends on `@babel/core` but `browserslist` cannot be loaded from `@marko/compiler` (eg Yarn Plug'n'Play): without `browserslist` no browserslist config is searched for, and targets that need it (browser queries, a named browserslist config, `esmodules`) fail with an error naming the missing package.

- [#4721](https://github.com/marko-js/marko/pull/4721) [`942b5e6`](https://github.com/marko-js/marko/commit/942b5e60bb6536e4225a02c4e9d91b39f6d7907f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Set Babel's Marko plugin up once instead of once per set of compile options, so compiles whose options are new objects each time (a new `babelConfig`, `fileSystem` or `resolveVirtualDependency` per file) no longer set it up again for every template. An unset `optimize` now follows `NODE_ENV`/`MARKO_DEBUG` on every compile; compiles that shared their options and cache kept the first compile's value.

## 5.43.4

### Patch Changes

- [#4701](https://github.com/marko-js/marko/pull/4701) [`3de9831`](https://github.com/marko-js/marko/commit/3de98312d4ab8b55bfb236f8956755bf170433a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Set up the compiler's Babel plugin once per set of options instead of on every compile (the parse stage of 2,882 templates takes about 1,035 ms, from 1,210 ms).

- [#4701](https://github.com/marko-js/marko/pull/4701) [`5974785`](https://github.com/marko-js/marko/commit/5974785847c3e3acadc7737a7c0c205900ed0b66) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Require htmljs-parser 5.22.2, which no longer throws on a line comment in a text tag's open tag (`<script// a</script>`).

- [#4701](https://github.com/marko-js/marko/pull/4701) [`042f0bd`](https://github.com/marko-js/marko/commit/042f0bd15c4365f20a0f31c8aeebaf277bcf6c0e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Parse templates about a quarter faster: the parser builds the Marko AST without a NodePath per tag (only the tags a taglib parse hook visits get one, once the tree is built).

- [#4698](https://github.com/marko-js/marko/pull/4698) [`11234cf`](https://github.com/marko-js/marko/commit/11234cfc7f65dfe82ae93d25a408ed5f9fed5520) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Speed up DOM compiles of templates that call tags with many params.

## 5.43.3

### Patch Changes

- [#4693](https://github.com/marko-js/marko/pull/4693) [`7077ffc`](https://github.com/marko-js/marko/commit/7077ffca3bc8339f9015fcda8220806b54236d3a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop adding to a Babel config's `parserOpts.plugins` on every compile.

- [#4695](https://github.com/marko-js/marko/pull/4695) [`7798ab8`](https://github.com/marko-js/marko/commit/7798ab8cf62592f26c0e0edea5c432f7632dccee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Raise htmljs-parser to 5.22, which fixes several misparses: regular expressions after keywords like `return`, escaped quotes and regular expressions in `<script>` bodies, `<!-- a->b -->` comments, spaced non-null `!` assertions, attribute values starting with a comment, and unfinished concise constructs at EOF.

## 5.43.2

### Patch Changes

- [#4681](https://github.com/marko-js/marko/pull/4681) [`cda3126`](https://github.com/marko-js/marko/commit/cda3126249b33bbc68334d767a6222b3bab9c58d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A taglib lookup's `getTag` no longer throws for a tag that fails to load (a `marko.json` entry or `marko-tag.json` that cannot be read, or a missing template), which since 5.43 broke tools reading a project with one such tag. The tag is not found and the lookup keeps why (`getTagError`). Compiling a template that uses the tag still fails, now with the error at the tag's name, and with `errorRecovery` it is one of the template's diagnostics. A `buildLookup` given an `onError` whose directory's taglibs fail to load (eg a `taglib-imports` entry that does not resolve) now returns the tags of the closest directory above that does load, rather than only the built in ones.

## 5.43.1

### Patch Changes

- [#4679](https://github.com/marko-js/marko/pull/4679) [`398cf89`](https://github.com/marko-js/marko/commit/398cf897a18b19aaac573f238817b0a0b7f46e19) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Depend on `resolve-sync` instead of bundling it, so a browser bundle of the compiler gets its browser defaults instead of Node-only code that threw `process is not defined` when loaded.

## 5.43.0

### Minor Changes

- [#4677](https://github.com/marko-js/marko/pull/4677) [`e382f12`](https://github.com/marko-js/marko/commit/e382f1202351d7c8256ec1c3191885e666e70324) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rebuild taglib discovery as per-directory lookups that read only what is used. A directory's lookup is built on first use from its parent's (or shared with it when the directory adds no taglibs), each directory's package is found with one stat, installed taglibs are found once per package, a tags dir is read whole the first time a tag is looked up through it, a `marko.json`'s `<tag>` entries load when used, and names merge through the chain on demand, so compiling templates across many directories no longer repeats dependency resolution or merges every taglib per directory. A local tag now replaces a native tag of the same name whole instead of inheriting its parse options, while a nearer definition of a translator's own tag still merges into it, keeping its hooks. Without the class API, a tag folder's entry is its `index.marko`, a `<name>.marko` or a `marko-tag.json`; renderers, hook entry files and older template names are class API only. `taglib.buildLookup` reads through the configured `fileSystem` and takes one as an optional fourth argument, and each file system gets its own cache. A relative class API `renderer` resolves through it too, using `resolve-sync`, rather than by patching `require.extensions`. A custom `fileSystem` may provide `realpathSync`, which resolves links in installed packages' paths. Comments in `marko.json` and `marko-tag.json` files are stripped by the compiler itself, about ten times faster, so `@luxass/strip-json-comments` is no longer a dependency. Translators and tools released before this keep working: a translator without `classTaglibs` that discovers `components` reads class API taglibs, tag definitions keep `getAttribute`/`forEachAttribute`, and `<meta>` keeps its `content` attribute declared. The lookup's `getAttribute`/`forEachAttribute` now find nothing. Drops the lookup's `taglibsById` (so `@marko/vite` 3.0 and earlier no longer pre-bundle installed taglibs' templates), `taglib-imports` of a `package.json` (list each dependency's `marko.json` instead), the `{ path, prefix }` form of `tags-dir`, the undocumented `htmlType: "custom-element"` and `template.html` tag entry, the internal `_loader`/`_finder`, tooling-only tag metadata (descriptions, autocomplete, attribute types), which TypeScript now provides (a tag is documented by the comment above its template's `Input`), and the `TagDefinition` fields `dir` (use the directory of `filePath`), `attributeGroups`, `deprecated` and top-level `openTagOnly` (read `parseOptions.openTagOnly`).

### Patch Changes

- [#4678](https://github.com/marko-js/marko/pull/4678) [`012a7e1`](https://github.com/marko-js/marko/commit/012a7e1978cacb8203bf2dd94cac78e9379416ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve `taglib-imports` and a template's imports of a package's `.marko` files through the compile's `fileSystem`, using `resolve-sync`, so files only that file system holds are found, including in the browser build. A template's imports resolve with `import` conditions, as a bundler would, and an imported package needs a `package.json`.

## 5.42.18

### Patch Changes

- [#4668](https://github.com/marko-js/marko/pull/4668) [`fcb6837`](https://github.com/marko-js/marko/commit/fcb6837e73458e202b8eb575b94f02185573d44a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow an empty nested control flow tag beside attribute tags under a control flow tag.

## 5.42.17

### Patch Changes

- [#4614](https://github.com/marko-js/marko/pull/4614) [`4a5e758`](https://github.com/marko-js/marko/commit/4a5e7582b4f271ea995c697f75883aba484aed75) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `t.markoPlaceholder(value)` escapes its value again when no `escape` argument is passed, and the other Marko node builders set an omitted optional field to `null`, as Babel's builders do.

- [#4624](https://github.com/marko-js/marko/pull/4624) [`ff3cec9`](https://github.com/marko-js/marko/commit/ff3cec995bf344ac76f993d99eda18f9842520ff) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Read the project's `package.json` through the `fileSystem` option when discovering taglibs, and read it again after `taglib.clearCaches()`, so a virtual or tracking file system sees it and a long-running dev process picks up new dependencies. Taglib JSON files are now read with a string encoding, like every other read, so a file system that only accepts a string encoding can load them.

- [#4637](https://github.com/marko-js/marko/pull/4637) [`fce28ac`](https://github.com/marko-js/marko/commit/fce28ac65de98cbe967c91ab08f71b6717bc920b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - With `errorRecovery`, a template whose parse, migrate, transform or analyze recorded an error now compiles to an empty module with its diagnostics, as it would throw without recovery, instead of translating past the error into a crash, an endless loop, or code that does not parse.

- [#4621](https://github.com/marko-js/marko/pull/4621) [`f52e0bd`](https://github.com/marko-js/marko/commit/f52e0bd14e88f1b1a99473885bca110ff5041224) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `//# sourceMappingURL=` comment in a template's code (after an `import`, in a `<script>`, in an event handler) being taken as the template's input source map: the compiled source map was rewritten through the map that comment named, so it no longer pointed at the template; a named `.map` file was read from disk past the `fileSystem` option; and `source` and `migrate` output dropped the comment.

- [#4620](https://github.com/marko-js/marko/pull/4620) [`23aed68`](https://github.com/marko-js/marko/commit/23aed68c08be9924e51cb9b22cf657638fa468e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When a migrator or transform builds a node without a source location, compile errors and diagnostics about it now mark the nearest part of the template that has one (the node's first located part, its attribute or its tag) instead of failing with "Cannot read properties of undefined", pointing at the start of the file, or pointing at an unrelated `await`.

- [#4611](https://github.com/marko-js/marko/pull/4611) [`81b2751`](https://github.com/marko-js/marko/commit/81b27514ad7ab986a2e5bef1dc977d903f79308f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Crawl a template's scope after the migrate stage, so transform sees bindings that migrators added or removed.

- [#4622](https://github.com/marko-js/marko/pull/4622) [`eab0534`](https://github.com/marko-js/marko/commit/eab0534dfdcaf8e6538154027b7c0dec68f311b8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Show the error text when a compile fails with several errors, or a `marko.json` option is invalid, in JavaScript engines whose error `stack` leaves out the message. In Node, the combined message no longer includes the compiler's own stack frames for an error without a location, and a `marko.json` option error no longer embeds its cause's stack trace.

## 5.42.16

### Patch Changes

- [#4598](https://github.com/marko-js/marko/pull/4598) [`df57ab1`](https://github.com/marko-js/marko/commit/df57ab19908ee90a1be821d885ad72d11ba83823) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Find a template's package root with a cached directory walk instead of `lasso-package-root`, dropping it and `lasso-caching-fs` from the dependencies. The lookup is `getRootPackage` on `@marko/compiler/modules`, beside `resolve` and `tryResolve`, so an environment without a real file system can replace it the same way.

- [#4583](https://github.com/marko-js/marko/pull/4583) [`60841bc`](https://github.com/marko-js/marko/commit/60841bcdc24e0452669b9745f0e82066e84440bd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update dependencies: the bundled Babel to 7.29.12, `htmljs-parser` 5.20, `@luxass/strip-json-comments` 2.0.2 and the bundled `entities` 9 in the compiler, `minimatch` 11 in `markoc`, and `magic-string` 1. `magic-string` 1 ships only ESM, so `engines.node` rises to `>=22.12.0`, the first Node 22 release that can `require()` it.

- [#4596](https://github.com/marko-js/marko/pull/4596) [`7546ef9`](https://github.com/marko-js/marko/commit/7546ef9966afaccc90ea7c4c6526dd4df99d97b4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop dependencies that Node now covers. The compiler resolves modules with `createRequire`, caching one per directory, instead of `resolve-from`; the require hook maps stack traces through Node's own source maps instead of `source-map-support`; and the `raptor-regexp` wildcard helper is inlined. The compiler also stops depending on `complain` and `self-closing-tags`, which it never imported, and `marko` resolves with `createRequire` instead of `resolve-from`.

## 5.42.15

### Patch Changes

- [#4558](https://github.com/marko-js/marko/pull/4558) [`13830ec`](https://github.com/marko-js/marko/commit/13830ec9a16ab29384afa5f5ffb44f0ffc6e1db0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile faster when Marko is the only Babel plugin (the `@marko/vite` default): the translated output is no longer re-crawled for scopes or walked by Babel's own pass when no later plugin reads it.

## 5.42.14

### Patch Changes

- [#4551](https://github.com/marko-js/marko/pull/4551) [`65a914b`](https://github.com/marko-js/marko/commit/65a914b9e40e4dcd9b1cdc62167bec930088ae03) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the native `<selectedcontent>` tag.

## 5.42.13

### Patch Changes

- [#4486](https://github.com/marko-js/marko/pull/4486) [`5e8b7d8`](https://github.com/marko-js/marko/commit/5e8b7d8f71830b83fc28fd88f8b4fb3d4403eeb4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag imported in a `static`, `server` or `client` statement (`static import Card from "./card.marko"`, then `<Card/>`) resolves to that import again, instead of failing with "Local variables must be in a dynamic tag unless they are PascalCase".

- [#4492](https://github.com/marko-js/marko/pull/4492) [`134baa7`](https://github.com/marko-js/marko/commit/134baa7a11d5c885dc2b226e3c0211ee1622705a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Strip the type imports of `static`, `server` and `client` statements where they are written, rather than moving every import of those statements out and back, which dropped what read them until the compiler crawled the template again.

## 5.42.12

### Patch Changes

- [#4455](https://github.com/marko-js/marko/pull/4455) [`c4b375a`](https://github.com/marko-js/marko/commit/c4b375aa5bba1b184797a362744f116630efda47) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A template now reads each template it renders once, and translates against the ones its analysis read. A taglib file newer than the compile cache, or missing, no longer crashes a compile that passes input to a custom tag, or overflows the stack on templates that render each other.

## 5.42.11

### Patch Changes

- [#4433](https://github.com/marko-js/marko/pull/4433) [`5f2dbee`](https://github.com/marko-js/marko/commit/5f2dbee729b310ef550c8e145478b8c76cca5989) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `getRuntimeEntryFiles`, `getRuntimeVersion` and `taglib.buildLookup` now follow what `configure()` sets, as compiles do. Called without a translator, they use the configured `translator` instead of the one detected from `package.json`, and `getRuntimeEntryFiles` uses the configured `optimize` before falling back to `MARKO_DEBUG`/`NODE_ENV`. A host that configures either no longer pre-bundles a runtime its templates never import.

- [#4432](https://github.com/marko-js/marko/pull/4432) [`a163005`](https://github.com/marko-js/marko/commit/a163005bfbcc5efee947e11c0ed70f0d8add9f81) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The default `hydrateIncludeImports` now also links `.pcss`, `.postcss`, `.stylus`, `.sss` and vanilla-extract `.css.ts` imports, so a server-only page importing its stylesheet in one of those languages ships it.

## 5.42.10

### Patch Changes

- [#4334](https://github.com/marko-js/marko/pull/4334) [`2048f4b`](https://github.com/marko-js/marko/commit/2048f4baea0f013526cdd1d4d6b681ccdd48f846) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an optimized build failing with "Property value expected type of string but got undefined" for the rare file path whose hashed template id came out undefined. Known template ids (`optimizeKnownTemplates`) no longer contain digits, so one can no longer equal another template's register id once an app passes more than 2862 known templates. The digest fix changes about half of hashed template ids, and known template ids change from the 2863rd template on, so rebuild server and client together.

## 5.42.9

### Patch Changes

- [#4302](https://github.com/marko-js/marko/pull/4302) [`13cea0d`](https://github.com/marko-js/marko/commit/13cea0ded36449c9cba179deee554fb26b265555) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep each comment in its own syntax in `output: "source"`, which printed `// a note` and `/* a note */` as `<!-- -->` HTML comments. The parser records the syntax on a new `MarkoComment.kind` field (`"html"`, `"line"` or `"block"`), which the `t.markoComment(value, kind)` builder also takes.

- [#4300](https://github.com/marko-js/marko/pull/4300) [`6c36c96`](https://github.com/marko-js/marko/commit/6c36c9652df4663bb10f155d10f33b655d9db1f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Parse a template in time linear in its tag count. Each parsed tag used to re-key every sibling parsed before it, so 16k sibling tags took about 2.9 s to parse instead of 0.35 s.

- [#4303](https://github.com/marko-js/marko/pull/4303) [`05b06d7`](https://github.com/marko-js/marko/commit/05b06d77ffd2c25dfb30b4acd222f1fab4b3f854) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expression parse errors no longer name Babel's internal `parseExpression()` API. An expression that is empty or only comments now reports "Expected an expression, but found only whitespace or comments.", and one followed by more input, such as `${a b}`, reports "Expected a single expression, but found `b` after it."

- [#4302](https://github.com/marko-js/marko/pull/4302) [`70451d2`](https://github.com/marko-js/marko/commit/70451d297746a9d5a4804308134d8ebaa44d0a31) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Strip a tag's type arguments and type parameters with `stripTypes`, so `output: "source"` prints `<foo<T>|x: T|>` as `<foo|x|>` and `<foo<string>/>` as `<foo/>`, like every other type annotation in the template.

- [#4300](https://github.com/marko-js/marko/pull/4300) [`0878583`](https://github.com/marko-js/marko/commit/0878583b3519daeb176b1e143e2943e3b10e717f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Window a compile error's code frame around the error column when a framed line is longer than 160 characters, so a long line (an inlined data URI, generated markup) no longer makes the error message grow with the source. The label still follows the markers, and the reported line and column are unchanged.

## 5.42.8

### Patch Changes

- [#4292](https://github.com/marko-js/marko/pull/4292) [`a81b35e`](https://github.com/marko-js/marko/commit/a81b35e190786f7b001e0c17248ac4115ce523bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the comments of a body that has no statements, such as `<button onClick() { /* todo */ }>`, without the stray `;` that source output printed before them, and keep the comments of a `static`, `server` or `client` block that holds only comments, which were dropped. A shorthand method also keeps its directives, such as `"use strict"`. The new `parseBlock` helper in `@marko/compiler/babel-utils` parses statements as a block that holds them. A `<script>` whose body has no statements, such as `<script value() {}/>`, no longer registers an effect, which left the client template referencing a setup function it never defined.

## 5.42.7

### Patch Changes

- [#3313](https://github.com/marko-js/marko/pull/3313) [`8e03f4a`](https://github.com/marko-js/marko/commit/8e03f4a272dfb30800486595bc58acd84668f544) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add the native `<search>` tag.

- [#4248](https://github.com/marko-js/marko/pull/4248) [`d36b447`](https://github.com/marko-js/marko/commit/d36b4477217efb78711d7e375c74f9cf3607ecbf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Append the coding-agent fix guide to a thrown `CompileError`'s `label` as well as its `message`, so bundler plugins that print `label` in place of the framed message keep the pointer.

- [#4245](https://github.com/marko-js/marko/pull/4245) [`8af26eb`](https://github.com/marko-js/marko/commit/8af26eb6663760af69ec3ad86c9207d3e6d0b2cb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An invalid parameter in an attribute method (`<a onClick(1){}>`) is now reported as a compile error with a code frame at the parameter, instead of crashing with Babel's `TypeError: Property params[0] of FunctionExpression …`.

- [#4241](https://github.com/marko-js/marko/pull/4241) [`6485a1f`](https://github.com/marko-js/marko/commit/6485a1ff7c2ee962beed8a30347de9fbe314b281) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `CompileResult` now follows the options passed to `compile*`: `ast` and `map` are `null` unless `ast: true` / `sourceMaps` are set, and `code` is `null` with `code: false`. Code that reads `ast` or `map` may need a null check. `TagDefinition` and `AttributeDefinition` mark fields that real definitions can omit as optional, declare `setFlag`, and `parseTypeArgs` / `parseTypeParams` are now declared.

- [#4253](https://github.com/marko-js/marko/pull/4253) [`0bde97c`](https://github.com/marko-js/marko/commit/0bde97c4cb198039aedb7f3fe13b9680c237e060) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ship a README and point the package homepage at the Compiler API reference on markojs.com.

- [#4268](https://github.com/marko-js/marko/pull/4268) [`413c8f3`](https://github.com/marko-js/marko/commit/413c8f351792c6c3f3826590fe33a19150e1760c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the `marko/translator` interop translator when an app on `marko@5` also depends on `@marko/runtime-tags`, instead of switching to the translator that rejects the Class API. When two Marko runtimes are depended on, the compile error now names both and points at the `translator` option.

- [#4247](https://github.com/marko-js/marko/pull/4247) [`348266e`](https://github.com/marko-js/marko/commit/348266e2ddcb07434ffa08c7eaef42132dfc3749) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the comments inside an open tag in source output, which were deleted before. Each is printed before the attribute after it, or after the last one, and a comma follows a value that a comment comes after, so the comment is not read as part of it.

- [#4238](https://github.com/marko-js/marko/pull/4238) [`1c73664`](https://github.com/marko-js/marko/commit/1c73664f966a0ad26ea1ad71e9aa1d693ea30ae5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep TypeScript on attribute methods and tag params in `output: "source"` and `"migrate"`: a shorthand method keeps its type parameters and parameter types (`onClick<T>(event: T) {}`), a function value with a return type is no longer rewritten as a shorthand that drops it, and tag params keep their types (`|x: T|`).

- [#4255](https://github.com/marko-js/marko/pull/4255) [`0848d17`](https://github.com/marko-js/marko/commit/0848d173030cf990e3fc23fc097cc70111e2b007) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - End a compiled template's source map `sourceRoot` with a path separator, so Node's `--enable-source-maps` and URL-based consumers such as browser devtools resolve the original `.marko` file instead of a path with the directory and file name run together.

- [#4238](https://github.com/marko-js/marko/pull/4238) [`1c73664`](https://github.com/marko-js/marko/commit/1c73664f966a0ad26ea1ad71e9aa1d693ea30ae5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape text content in `output: "source"` and `"migrate"` with htmljs-parser's `escapeText`, so a literal `\${text}` no longer comes back as a live placeholder, and stop inserting a space between adjacent text nodes, which rendered as an extra space.

- [#4242](https://github.com/marko-js/marko/pull/4242) [`4c04d1d`](https://github.com/marko-js/marko/commit/4c04d1df5b6527355b7093d9ae5f29d4355a9f0a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Accept a tag var that ends in a line comment (`<div/el // the box\n  class="box"/>`), which htmljs-parser folds into the var, and keep the comment from swallowing the rest of the tag in source output.

- [#4244](https://github.com/marko-js/marko/pull/4244) [`710a6f2`](https://github.com/marko-js/marko/commit/710a6f2c727321a673f3aaa1a23551ab070f8790) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Template text now collapses only HTML's ASCII whitespace (space, tab, newline, carriage return, form feed). A non-breaking space, U+2028, U+2029 or U+FEFF typed in text is kept instead of becoming a plain space, matching attribute values.

## 5.42.6

### Patch Changes

- [#4223](https://github.com/marko-js/marko/pull/4223) [`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An analyze error in a template loaded for a tag is now reported against that template's file. Previously the parent re-recorded it, printing the parent's filename and code frame at the child's line and column.

- [#4226](https://github.com/marko-js/marko/pull/4226) [`d1210d2`](https://github.com/marko-js/marko/commit/d1210d28b325d5f0499f3cfcd79cc13911a4c168) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Print async shorthand methods back as shorthand (`async onClick() {}`) in `output: "source"` and `"migrate"`, instead of expanding them to `onClick=(async function () {})`.

## 5.42.5

### Patch Changes

- [#4107](https://github.com/marko-js/marko/pull/4107) [`f5df06a`](https://github.com/marko-js/marko/commit/f5df06a275483a5fb5469f61759224e5defc91bc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize custom `getTemplateId` results to the same character set as built-in template ids.

## 5.42.4

### Patch Changes

- [#4097](https://github.com/marko-js/marko/pull/4097) [`29d1db2`](https://github.com/marko-js/marko/commit/29d1db2bd86ef49bbeaf00c2d14af73e1b9b53d6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Advance a file's compile stage to `translate` as soon as its analysis completes, so a translator can tell a template loaded mid-analysis (an import cycle) from one that finished.

- [#4092](https://github.com/marko-js/marko/pull/4092) [`26e88cd`](https://github.com/marko-js/marko/commit/26e88cd71a42c75f01d760ae874f866462ad9f9e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error for a spread argument on a custom tag (`<child(...args)/>`). A template cannot reference its arguments, and the client output previously imported a signal the child never exported.

## 5.42.3

### Patch Changes

- [#4035](https://github.com/marko-js/marko/pull/4035) [`b8c9b0d`](https://github.com/marko-js/marko/commit/b8c9b0d207ddc76d081c016809815f800f7ac165) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a child template's compile error instead of marking the parent tag unresolved, and name an imported tag in the missing-tag error rather than printing `<undefined>`.

- [#4045](https://github.com/marko-js/marko/pull/4045) [`ea72f0e`](https://github.com/marko-js/marko/commit/ea72f0e5b68b4c3f87ac7fb2bd7e4bbd2fb3c1f8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop folding unusual characters in template ids to `/`, which let distinct paths collide (`foo+bar.marko` and `foo/bar.marko` produced one id, silently cross-wiring the two templates in the resume registry). Only characters unsafe in a string/URL/filesystem context are percent-encoded now; benign punctuation such as `+`, `[`, `(` and `@` passes through literally. Also documents the `getTemplateId` config override.

- [#4042](https://github.com/marko-js/marko/pull/4042) [`90e206e`](https://github.com/marko-js/marko/commit/90e206ea27b30e74bf3b9d676bd06aca352716dd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reject an unrecognized `output` compiler option with an error naming the accepted values (`html`, `dom`, `source`, `migrate`, `hydrate`) instead of silently compiling to the DOM runtime. Also stop caching a taglib whose JSON failed to parse, so fixing a broken `marko-tag.json` takes effect without restarting, and include the JSON parse error in the message.

## 5.42.2

### Patch Changes

- [#4019](https://github.com/marko-js/marko/pull/4019) [`15b32e4`](https://github.com/marko-js/marko/commit/15b32e4102bece016e1a707c37dda2acb4de0a7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop installing `entities` in consumer projects; it is bundled into the published output.

- [#4018](https://github.com/marko-js/marko/pull/4018) [`242877d`](https://github.com/marko-js/marko/commit/242877d37a7e8bd48c0bf130f6aa2a0f8d4546da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Replace the `he` dependency with `entities`, bundled and exposed as a `decodeHTML` babel-utils export.

## 5.42.1

### Patch Changes

- [#3932](https://github.com/marko-js/marko/pull/3932) [`56f226d`](https://github.com/marko-js/marko/commit/56f226d2049d22cb0ef65a36c358dcc9feba1881) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Invalidate a cached template when a child template it analyzed changes, including transitively.

- [#3943](https://github.com/marko-js/marko/pull/3943) [`672c5e1`](https://github.com/marko-js/marko/commit/672c5e1af789dc34bd62cd1f1067d90dbac01cbc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Append the agent fix-guide pointer to the first recovered diagnostic when compiling with `errorRecovery`, which previously only reached thrown errors.

## 5.42.0

### Minor Changes

- [#3925](https://github.com/marko-js/marko/pull/3925) [`011ce07`](https://github.com/marko-js/marko/commit/011ce0795de8d2012f0f0babd0929e80fe28ad2a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support an `async` keyword before shorthand methods, eg `<button async onClick() { await save() }>` and the default attribute form `<my-tag async (event) { ... }>`. A shorthand method can no longer be named `async`.

### Patch Changes

- [#3877](https://github.com/marko-js/marko/pull/3877) [`4adcb25`](https://github.com/marko-js/marko/commit/4adcb25996368d3e456c6ad25d7af7fadbeaa2da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Bound a failed attribute value parse to the attribute value instead of the rest of the file.

- [#3878](https://github.com/marko-js/marko/pull/3878) [`e03de1a`](https://github.com/marko-js/marko/commit/e03de1a9d3bb01c2440e19e9be5216fc3097342c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep preserving whitespace after a nested preserve-whitespace tag (eg a `<textarea>` inside `<pre>`) closes.

- [#3913](https://github.com/marko-js/marko/pull/3913) [`f0650fe`](https://github.com/marko-js/marko/commit/f0650fe1b5d8d3c061ce3af7ac5ab01eed90417b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop the source printer reindenting the body of a whitespace-preserving tag (`pre`, `script`, `style`, `textarea`), which rewrote user content on every `output: "source"` / `markoc --migrate` pass.

- [#3881](https://github.com/marko-js/marko/pull/3881) [`ab2d7c9`](https://github.com/marko-js/marko/commit/ab2d7c90d4ee19d57f2f09dcf9e0a38fa78950bc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the `@`-half's attribute props (type, required, default-value, autocomplete) when an `"@x <x>"` taglib shorthand also declares a nested tag, and accept the dashed `target-property` spelling there.

- [#3879](https://github.com/marko-js/marko/pull/3879) [`710d920`](https://github.com/marko-js/marko/commit/710d920bc2e5d9d9b85d87f27a45bd4528836857) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Detect "template within a tags directory" from the taglib finder's discovered directories, so a package itself named `tags` can still contain Class API templates.

- [#3876](https://github.com/marko-js/marko/pull/3876) [`3c2b628`](https://github.com/marko-js/marko/commit/3c2b628618bed8aef684913eefaa827e75ad5f3b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a trimmed text node's end position overshooting by the amount of trimmed leading whitespace.

## 5.41.18

### Patch Changes

- [#3784](https://github.com/marko-js/marko/pull/3784) [`4bc0479`](https://github.com/marko-js/marko/commit/4bc0479104006a6d6593a6127d5e9174ece1879c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Honor a `MARKO_AGENT_FIX_GUIDE` environment variable that force-enables (`1`) or suppresses (`0`) the coding-agent fix-guide pointer regardless of detected agent markers.

- [#3843](https://github.com/marko-js/marko/pull/3843) [`877f821`](https://github.com/marko-js/marko/commit/877f821dc77d8d841c354687bae49de1b637a221) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A custom tag invoked with arguments and a body (`<my-tag("a")>hi</my-tag>`) is now a compile error instead of silently dropping the body; dynamic tags still allow arguments with fallback content.

- [#3846](https://github.com/marko-js/marko/pull/3846) [`1a881a5`](https://github.com/marko-js/marko/commit/1a881a5dbd69c76c4cd1eda0480a16b286931cfc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Prototype-less objects in template metadata now clone correctly between compile phases instead of crashing the compile.

- [#3795](https://github.com/marko-js/marko/pull/3795) [`97ab05e`](https://github.com/marko-js/marko/commit/97ab05e39f5cb0010da1591413558d333f27e6a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Replace Babel's "invalid left-hand side in function parameter list" parse error for invalid tag variables with a message that names the tag variable and links its docs.

- [#3773](https://github.com/marko-js/marko/pull/3773) [`eb25d4c`](https://github.com/marko-js/marko/commit/eb25d4ce19d698ea22c702b1a20aa4855f7562c8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `getTagDefForTagName` tracking seen tags by name while checking by definition, which re-ran the watch file check on every call and pushed duplicate watch file entries.

- [#3848](https://github.com/marko-js/marko/pull/3848) [`05f3a1a`](https://github.com/marko-js/marko/commit/05f3a1a56af8538d9bb0545452143c8aba19b6e3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The taglib finder cache is now keyed per translator, so a process compiling with both the Marko 5 and Marko 6 translators (e.g. a language server over a mixed workspace) no longer lets whichever translator runs first freeze tag discovery for the other.

- [#3849](https://github.com/marko-js/marko/pull/3849) [`798521c`](https://github.com/marko-js/marko/commit/798521c3315316214c8cbec0aba40bb6a5f6c6d5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `taglib.register()` now takes effect for translators that have already compiled; previously the per-translator taglib list was memoized forever and even the documented `taglib.clearCaches()` did not reset it.

## 5.41.17

### Patch Changes

- [#3745](https://github.com/marko-js/marko/pull/3745) [`1b22357`](https://github.com/marko-js/marko/commit/1b22357f1e2024a21e91379494bd958eb2748fac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Clarify the dynamic `<style>` placement warning, document the `Marko.Global` augmentation path for typing `$global`, cover `static` and the `<let>`-as-a-formula pitfall in the cheat sheet, and mark the four compiler options that only the Marko 5 translator implements.

## 5.41.16

### Patch Changes

- [#3728](https://github.com/marko-js/marko/pull/3728) [`34d8679`](https://github.com/marko-js/marko/commit/34d8679a780635abb3439777e591d28dad36c0ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Replace the parser's "reserved and cannot be used as an HTML tag" error for a statement tag written in html mode with one that names the concise form, and point `<export/value>` at `<return>`.

## 5.41.15

### Patch Changes

- [#3692](https://github.com/marko-js/marko/pull/3692) [`f0fc90a`](https://github.com/marko-js/marko/commit/f0fc90a38672b3d355d7e04c788600c175a18f63) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop blanking modules inside Babel's re-export barrels. Emptying `@babel/generator`'s jsx printer perturbed the bundler's analysis of the barrel that assembles the printer, and parentheses were dropped from generated code: `(await fetch(url)).json()` printed as `await fetch(url).json()`. The remaining prunes, which rewrite explicit registries rather than blanking modules, are unaffected.

## 5.41.14

### Patch Changes

- [#3690](https://github.com/marko-js/marko/pull/3690) [`596d441`](https://github.com/marko-js/marko/commit/596d44153f57651d52c24e933a0dec3dee633cb4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Restore three Babel modules that the last release pruned but the compiler does reach. `@babel/generator`'s flow printer is borrowed by the class printer and owns `TypeParameterDeclaration`, so dropping it mangled unrelated output: an arrow IIFE lost its wrapping parentheses and emitted `}()`. The flow and jsx node definitions are needed because `helper-create-class-features-plugin` registers a `JSXIdentifier` visitor, which `@babel/traverse` rejects when the type is missing.

## 5.41.13

### Patch Changes

- [#3688](https://github.com/marko-js/marko/pull/3688) [`ab1087b`](https://github.com/marko-js/marko/commit/ab1087b0010f269902b9efa6160fcb6f3b46d162) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Prune unreachable Babel code from the bundled compiler. The parser's flow, jsx, estree and v8intrinsic syntax plugins are stubbed; `helper-create-class-features-plugin` is pointed at the one module the TypeScript transform uses instead of its barrel; the runtime helper table keeps only the four helpers anything here can request; and the flow/jsx printers and node definitions, the generated `assertFoo` helpers, the uppercase builder aliases and the missing-plugin suggestion table are dropped. `dist/babel.js` goes from 2084 KB to 1626 KB and `dist/babel.web.js` from 1966 KB to 1509 KB, with compiled output unchanged.

## 5.41.12

### Patch Changes

- [#3680](https://github.com/marko-js/marko/pull/3680) [`f47497c`](https://github.com/marko-js/marko/commit/f47497c0e250b60baa0e42db9ba71982ab045c36) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix taglib attribute definitions being lost when a taglib is loaded a second time, which left `clearCaches()` (used by hot reload) with untyped attributes.

## 5.41.11

### Patch Changes

- [#3665](https://github.com/marko-js/marko/pull/3665) [`180251f`](https://github.com/marko-js/marko/commit/180251f7773892e34bf1d2b8cb07dd84d746f121) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `compileFile` and `compileFileSync` throwing a `TypeError` when called without a config, instead of falling back to the configured file system.

- [#3670](https://github.com/marko-js/marko/pull/3670) [`0f2334b`](https://github.com/marko-js/marko/commit/0f2334b946c0286f95e6d2cd660ec18997dee1a0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compile errors surfacing as `TypeError: cyan is not a function` when the compiler is bundled for the browser, so the diagnostic renders instead.

## 5.41.10

### Patch Changes

- [#3648](https://github.com/marko-js/marko/pull/3648) [`ded2fd5`](https://github.com/marko-js/marko/commit/ded2fd5c466dfbdf4191793638434dd99d403365) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move a comment that directly precedes an `@attributeTag` into the attribute tags with it, rather than leaving it behind in the body.

- [#3642](https://github.com/marko-js/marko/pull/3642) [`3e29e2c`](https://github.com/marko-js/marko/commit/3e29e2c057d0dad921fb69a9315a74d85dd452a1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An object literal holding a method or accessor is no longer treated as a compile-time constant, a computed `__proto__` key stays an own property, and mixing a BigInt with a number no longer throws.

## 5.41.9

### Patch Changes

- [#3590](https://github.com/marko-js/marko/pull/3590) [`2e09659`](https://github.com/marko-js/marko/commit/2e0965955920da25befee30708f7b05779a8331e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Declare `engines.node: ">=22"`, matching the other published packages. The previous `18 || 20 || >=22` range could not resolve on Node 18 — the `@luxass/strip-json-comments` dependency requires `>=20` — and both 18 and 20 are past end-of-life, so the range now matches the documented policy of supporting the maintained Node releases.

## 5.41.8

### Patch Changes

- [#3582](https://github.com/marko-js/marko/pull/3582) [`2349fdb`](https://github.com/marko-js/marko/commit/2349fdb2e7dee53e19f17dceed75840ede5c3ae4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Bundle the compiler with rolldown instead of compiling file-by-file with babel. The published output drops from 54 files to 5 and is 17% smaller; every `exports` entry point and its module shape are unchanged.

## 5.41.7

### Patch Changes

- [#3586](https://github.com/marko-js/marko/pull/3586) [`8f38f88`](https://github.com/marko-js/marko/commit/8f38f880daf4edddf2e7c0b76f9293b33f79b95d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop publishing `internal/babel` as `"type": "commonjs"`. The directory ships only the ESM `index.ts` that `exports["./internal/babel"].types` points at, so the CommonJS marker made TypeScript reject it under `verbatimModuleSyntax` with `TS1295: ECMAScript imports and exports cannot be written in a CommonJS file`.

## 5.41.6

### Patch Changes

- [#3583](https://github.com/marko-js/marko/pull/3583) [`44e3dc5`](https://github.com/marko-js/marko/commit/44e3dc523b2128699ef0ea16f153b712a1bf06c2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `dist/babel.js` shipping an unresolvable `require("@babel/preset-typescript/package.json")`, which broke bundling the compiler — `@marko/ts-plugin` and `marko-vscode` both failed with `Could not resolve "@babel/preset-typescript/package.json"`.

## 5.41.5

### Patch Changes

- [#3580](https://github.com/marko-js/marko/pull/3580) [`6ad87d9`](https://github.com/marko-js/marko/commit/6ad87d998bb33215a020fdc67dca176b0e540123) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Convert the compiler's sources to ES modules. The published CommonJS output and every `exports` entry point are unchanged.

## 5.41.4

### Patch Changes

- [#3514](https://github.com/marko-js/marko/pull/3514) [`0187289`](https://github.com/marko-js/marko/commit/0187289c719f8ba6590a9f092c576c865a46e5da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Declare `magic-string` as a dependency — it is imported by the published `index.d.ts` but was previously only available via hoisting.

## 5.41.3

### Patch Changes

- [#3501](https://github.com/marko-js/marko/pull/3501) [`bc7a375`](https://github.com/marko-js/marko/commit/bc7a375ec7644aaaa6a243d14e332a452c42a6fe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Propagate package identity through `taglib-imports` so tags from a nested imported taglib resolve by their package name instead of a realpath (eg pnpm's virtual store) that may not be importable.

## 5.41.2

### Patch Changes

- [#3428](https://github.com/marko-js/marko/pull/3428) [`9deacb1`](https://github.com/marko-js/marko/commit/9deacb173e1820ec079039d3c66e5d79f69b503d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep sourcemaps for extracted `<style>` blocks even when the main output map is skipped. The compiler no longer emits a sourcemap for entry outputs (`hydrate`, or a `page`/`load` entry) since the generated wrapper maps back to nothing useful, and the `<style>` extractor now derives its virtual dependency's sourcemap from the configured `sourceMaps` option instead of the (now conditionally disabled) Babel output setting. Together this lets a bundler integration enable `sourceMaps` for entry compiles to preserve CSS sourcemaps without also emitting a meaningless map for the entry wrapper.

## 5.41.1

### Patch Changes

- [#3423](https://github.com/marko-js/marko/pull/3423) [`7b70362`](https://github.com/marko-js/marko/commit/7b70362ec027e2f735b8782d38b388da7da3e193) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Guide coding agents to the marko cheat sheet on compile errors.

## 5.41.0

### Minor Changes

- [#3418](https://github.com/marko-js/marko/pull/3418) [`688f52b`](https://github.com/marko-js/marko/commit/688f52bfef1dbf4029f3862d6a8cf6b2c2a9274e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Import tags from installed packages by the name their taglib was resolved through, instead of by a realpath which for a virtual store (eg pnpm) is not importable.

## 5.40.2

### Patch Changes

- [#3388](https://github.com/marko-js/marko/pull/3388) [`642c68d`](https://github.com/marko-js/marko/commit/642c68d4736d24533de0021901a6c556413c621c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make common syntax errors self-guiding. Call-style control flow (`<if(cond)>`, `<await(x) p>`, `<show(x)>`) now says how to write the condition/value as an attribute; bare JS declarations at the template root (`let count = 0;`) and slashless `<let count=0>`/`<const x=1>` point at the tag-variable form and `static`; unknown tags from other frameworks get curated pointers (`<slot>` → `<${input.content}/>`, `<state>` → `<let>`) before falling back to nearest-name suggestions; JSX-style brace-wrapped attribute values (`onClick={handler}` and values that only parse once unwrapped) explain that attribute values are plain JavaScript expressions; attribute tags on `<await>` point at `<try>` with `<@placeholder>`/`<@catch>`. Also fixes a typo in the nested-attribute-tags assertion message ("Tag not support" → "Tag does not support").

- [#3390](https://github.com/marko-js/marko/pull/3390) [`ec97955`](https://github.com/marko-js/marko/commit/ec97955940333049a7ceb014cae9cc7d1339c749) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report every analyze-stage error in a template at once instead of stopping at the first. Analyze failures are now recorded through the compiler's diagnostics channel (`diagnosticError`), and the compiler mirrors the parse layer by throwing all error diagnostics together at the end of the analyze stage (duplicates deduped, capped at 8) — or, when compiling with `errorRecovery`, keeping them as recoverable diagnostics for editors instead of throwing. The tags translator reports tag-level analysis failures this way, skipping the failed tag's subtree to avoid cascading follow-on errors. Templates with a single error produce byte-identical output.

## 5.40.1

### Patch Changes

- [#3333](https://github.com/marko-js/marko/pull/3333) [`4fedb7e`](https://github.com/marko-js/marko/commit/4fedb7ebde2ae60e06319ba3277865d9589a8017) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update dependencies to their latest compatible versions.

## 5.40.0

### Minor Changes

- [#3301](https://github.com/marko-js/marko/pull/3301) [`ecc342c`](https://github.com/marko-js/marko/commit/ecc342c136a1a796e982fb17bfb6436fe7f5757c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Discover custom tags grouped one level deep inside non-tag folders under a `tags` directory (e.g. `tags/icons/icon-chevron.marko` exposes `<icon-chevron>`).

## 5.39.66

### Patch Changes

- [#3282](https://github.com/marko-js/marko/pull/3282) [`0144550`](https://github.com/marko-js/marko/commit/0144550a3c9d301a496110a96defbb47361c04eb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the `Scopable` alias to `MarkoTagBody`. It was already treated as scopable by the runtime checks (`isScopable`/`isScope`, so it gets its own scope) but was missing from the `Scopable` alias group, so Babel's scope-crawl reset visitor — which is registered via that alias — never reset a tag body's bindings during an ancestor/program-level `scope.crawl()`; it appended freshly-collected references on top of stale ones. Combined with an AST mutation that moves a reference out of a removed subtree (e.g. flattening a text-only `<if>`), a tag-body parameter (`<await>` value, `<for>` item) could retain a reference into the removed nodes, making the analyzer emit invalid output such as `const  = _content_resume(...)` that crashed the bundler.

## 5.39.65

### Patch Changes

- [#3219](https://github.com/marko-js/marko/pull/3219) [`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add parse time compile error for attribute tags used in top level control flow.

## 5.39.64

### Patch Changes

- [#3210](https://github.com/marko-js/marko/pull/3210) [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add compiler entry compilation and native asset handling for bundler integrations.

  - `entry: "page" | "load"` compiles a template as a top level page entry or a lazily loaded entry, replacing the deprecated `output: "hydrate"`.
  - `linkAssets: { runtime, onAsset }` connects the bundler: `onAsset(kind, file, id)` is called for every discovered page and load entry, and `runtime` names a module whose `flush` function resolves an asset id into the HTML for its tags while rendering.

  With `linkAssets` configured the server tracks the assets needed by each page, writing their script tags into the streamed HTML (at the end of `<head>` when rendered, otherwise before the first flush).

- [#3210](https://github.com/marko-js/marko/pull/3210) [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add version APIs for tooling: `@marko/compiler` now exports its `version`, translators export theirs, and `getRuntimeVersion(translator)` returns the resolved translator's version.

## 5.39.63

### Patch Changes

- [#3156](https://github.com/marko-js/marko/pull/3156) [`c8fe2fb`](https://github.com/marko-js/marko/commit/c8fe2fb657ff8733e30549f1935b72d1654cba00) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose types for internal babel file through package.json exports.

## 5.39.62

### Patch Changes

- [#3133](https://github.com/marko-js/marko/pull/3133) [`1ca1a71`](https://github.com/marko-js/marko/commit/1ca1a71d0f07c2e9e233899c4677005026873942) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add validations around tags api attribute names.

## 5.39.61

### Patch Changes

- [#3130](https://github.com/marko-js/marko/pull/3130) [`2dc2152`](https://github.com/marko-js/marko/commit/2dc21520fbd1029c55c7e6c8c4f1a641d5cb8b90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support bound attribute modifiers as a way to cast change handler values.

## 5.39.60

### Patch Changes

- [#3119](https://github.com/marko-js/marko/pull/3119) [`109e423`](https://github.com/marko-js/marko/commit/109e4237b2ba12cc1db11f345614e62ab5d675e0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where babel internal api was not correctly using package overrides when publishing.

## 5.39.59

### Patch Changes

- [#3117](https://github.com/marko-js/marko/pull/3117) [`e0419aa`](https://github.com/marko-js/marko/commit/e0419aaea01c9125fc5b67cfb51ed5fabb674dbb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrades eslint which captured some unecessary variable initializations and assignments.

- [#3118](https://github.com/marko-js/marko/pull/3118) [`1961089`](https://github.com/marko-js/marko/commit/1961089c02743978cc4887346ff293a160d5139a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid loading babel configs when babel is not installed locally.

## 5.39.58

### Patch Changes

- [#3110](https://github.com/marko-js/marko/pull/3110) [`900a3d5`](https://github.com/marko-js/marko/commit/900a3d54a97606fb8be1a4b7d90d03313d5d7643) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure types stripped before transform phase in compiler.

## 5.39.57

### Patch Changes

- [#3108](https://github.com/marko-js/marko/pull/3108) [`97cf126`](https://github.com/marko-js/marko/commit/97cf126772fa4521f171d3d968b18a11c6e0028f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with translating concise mode tags api style tag.

- [#3108](https://github.com/marko-js/marko/pull/3108) [`f1a93a7`](https://github.com/marko-js/marko/commit/f1a93a7f4a0230aa57cf62aea094db370e0a0fad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser to fix a concise mode whitespace normalization issue.

## 5.39.56

### Patch Changes

- [#3097](https://github.com/marko-js/marko/pull/3097) [`f774948`](https://github.com/marko-js/marko/commit/f774948773e89c4f7e4564fa2eb1c0cc7569bbfa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Revert a recent change to preserve parenthesized expressions in the compiler.
  This caused a regression through some analysis which did not account for parenthesized expressions.

- [#3096](https://github.com/marko-js/marko/pull/3096) [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize controllable values following the same rules as DOM normalization before triggering change handlers.

## 5.39.55

### Patch Changes

- [#3081](https://github.com/marko-js/marko/pull/3081) [`a6bfcdc`](https://github.com/marko-js/marko/commit/a6bfcdce1174e37b76cce297e859646fdecd7adc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression that prevented loading @marko/compiler in the browser.

## 5.39.54

### Patch Changes

- [#3079](https://github.com/marko-js/marko/pull/3079) [`06842e9`](https://github.com/marko-js/marko/commit/06842e9bd39ccf3b9b5fc25f4de33e9c399f954b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Bundle babel with rolldown instead of esbuild (produces smaller bundle).

## 5.39.53

### Patch Changes

- [#3077](https://github.com/marko-js/marko/pull/3077) [`020dfd4`](https://github.com/marko-js/marko/commit/020dfd4bbb780aa83f2233097217d0cb27b3e26a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure browserslist is an optional dependency with bundled babel.

## 5.39.52

### Patch Changes

- [#3075](https://github.com/marko-js/marko/pull/3075) [`fe579b5`](https://github.com/marko-js/marko/commit/fe579b53fb5b3341654268a68546d48a39bde57a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add stub types for babel packages in internal compiler api.

## 5.39.51

### Patch Changes

- [#3073](https://github.com/marko-js/marko/pull/3073) [`1aabdc3`](https://github.com/marko-js/marko/commit/1aabdc30bb7fa3b82e76a5b4724f469133f14c85) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove direct dependency on babel, refactor to use internal copy.

## 5.39.50

### Patch Changes

- [#3071](https://github.com/marko-js/marko/pull/3071) [`c5d31de`](https://github.com/marko-js/marko/commit/c5d31de1b55b26ffb746b7a03b01f2ce26ba0981) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix babel ast patching logic to work with latest babel.

## 5.39.49

### Patch Changes

- [#3061](https://github.com/marko-js/marko/pull/3061) [`0134076`](https://github.com/marko-js/marko/commit/0134076c0e11173a5e9c377aefb0d9709a3a6415) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add ability for generated template ids to be overwritten via compiler config.

## 5.39.48

### Patch Changes

- [#3044](https://github.com/marko-js/marko/pull/3044) [`2a43f7e`](https://github.com/marko-js/marko/commit/2a43f7e4147553779133a94c88f8c965fc8dd19f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve logic around building up analyzed watch files.

## 5.39.47

### Patch Changes

- [#3028](https://github.com/marko-js/marko/pull/3028) [`72a614d`](https://github.com/marko-js/marko/commit/72a614d9494f1b65060310b7abc0c54d1fd4767b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with var's inside scriptlets having incorrect scoping.

## 5.39.46

### Patch Changes

- [#3024](https://github.com/marko-js/marko/pull/3024) [`f634f38`](https://github.com/marko-js/marko/commit/f634f38d6dfffd72c23b4ec7e7bf5596ebd0b5de) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use compiler modules api to read CWD in interop code.

## 5.39.45

### Patch Changes

- [#3001](https://github.com/marko-js/marko/pull/3001) [`792dd1d`](https://github.com/marko-js/marko/commit/792dd1d5d193554889f7ba6e734c1730b947cf2d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose Marko target api on compiled meta data.

- [#2999](https://github.com/marko-js/marko/pull/2999) [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for "use class" comment to opt into to class api when exclusive `tags` folders prefer tags api.

- [#2999](https://github.com/marko-js/marko/pull/2999) [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add exclusive `tags` folder discovery as a "prefer tags api" heuristic in interop mode.

## 5.39.44

### Patch Changes

- [#2996](https://github.com/marko-js/marko/pull/2996) [`1a65ff3`](https://github.com/marko-js/marko/commit/1a65ff3f4ed31b1e3fab37328962950db28a68e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move strip types logic to be after transform phase.

- [#2994](https://github.com/marko-js/marko/pull/2994) [`1bf2788`](https://github.com/marko-js/marko/commit/1bf2788042fd3e6928303c5782909612a59c5206) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure MarkoScriptlet's are visited for outer binding identifiers.

- [#2996](https://github.com/marko-js/marko/pull/2996) [`2a23dec`](https://github.com/marko-js/marko/commit/2a23decc64b3dbfea024241b1301dba7f6d69679) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run parse hooks after the main parse phase is complete.

## 5.39.43

### Patch Changes

- [#2983](https://github.com/marko-js/marko/pull/2983) [`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Default title tag to be text only for Marko 6.

- [#2978](https://github.com/marko-js/marko/pull/2978) [`55fd324`](https://github.com/marko-js/marko/commit/55fd324c3f4ea00535856c7719f8b4c46f55de40) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update compiler to avoid mutating translator visitors.

- [#2983](https://github.com/marko-js/marko/pull/2983) [`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize taglib ids to be consistent with register ids and across Marko 5/6.

## 5.39.42

### Patch Changes

- [#2949](https://github.com/marko-js/marko/pull/2949) [`6648a22`](https://github.com/marko-js/marko/commit/6648a2229084e3ae431c175fb283e41b9bb1dab5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow compiler import helper to be used outside of translate.

## 5.39.41

### Patch Changes

- [#2906](https://github.com/marko-js/marko/pull/2906) [`c6a9c12`](https://github.com/marko-js/marko/commit/c6a9c125e82d9a1fbb158677cc8c26a94d80e2ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with incorrect babel scopes after stripping types.

## 5.39.40

### Patch Changes

- [#2859](https://github.com/marko-js/marko/pull/2859) [`22112e5`](https://github.com/marko-js/marko/commit/22112e524cf12baf0b119a5ad3417145459a159c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure markoOpts is always accurate when running child template analysis.

## 5.39.39

### Patch Changes

- [#2855](https://github.com/marko-js/marko/pull/2855) [`29173ce`](https://github.com/marko-js/marko/commit/29173ced3806d932eb05dc14002fc4969ef4ac6b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure scopes are crawled before stripping types.

## 5.39.38

### Patch Changes

- [#2853](https://github.com/marko-js/marko/pull/2853) [`b52a62f`](https://github.com/marko-js/marko/commit/b52a62f3ae5d07bee23685289aec169476820f69) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure stripTypes compiler option is applied when targeting source output.

## 5.39.37

### Patch Changes

- [#2834](https://github.com/marko-js/marko/pull/2834) [`5c9a37f`](https://github.com/marko-js/marko/commit/5c9a37fa17c6a2f5f771c919b8415e4dfb25fca4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue striping type specifiers in imports.

## 5.39.36

### Patch Changes

- [#2830](https://github.com/marko-js/marko/pull/2830) [`9a688af`](https://github.com/marko-js/marko/commit/9a688af3c92a73ae7492cdaa4b9ff1e0b2f9127e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with static/server/client statements with type imports not properly being stripped.

## 5.39.35

### Patch Changes

- [#2823](https://github.com/marko-js/marko/pull/2823) [`58c2165`](https://github.com/marko-js/marko/commit/58c21653aa0a1d6e1db208c36a1a584b44ba2ff0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure type stripping runs before transform phase in compiler.

## 5.39.34

### Patch Changes

- [#2815](https://github.com/marko-js/marko/pull/2815) [`ed8d064`](https://github.com/marko-js/marko/commit/ed8d064d154532cfa7c12be524d6b47556da0c7f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure `@marko/compiler/modules` always uses packagem name imports for easier aliasing in website tooling.

## 5.39.33

### Patch Changes

- [#2756](https://github.com/marko-js/marko/pull/2756) [`46f1f90`](https://github.com/marko-js/marko/commit/46f1f9075043754aadec1175db5885f72c84e016) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tags api compat.

## 5.39.32

### Patch Changes

- [#2753](https://github.com/marko-js/marko/pull/2753) [`9ba0cab`](https://github.com/marko-js/marko/commit/9ba0cab6474e7cd483b93992be5b8b5e7c8df0aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update package dependencies.

## 5.39.31

### Patch Changes

- [#2749](https://github.com/marko-js/marko/pull/2749) [`9e0684f`](https://github.com/marko-js/marko/commit/9e0684f1171d7ab8364be719c4cf5b62df78126c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Prevent loss of comments in a scriptlet without statements

## 5.39.30

### Patch Changes

- [#2743](https://github.com/marko-js/marko/pull/2743) [`5b3ca5c`](https://github.com/marko-js/marko/commit/5b3ca5ce79b2a90ef505f290c6b17344ebcf3372) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Minor improvements to class/id shorthand parsing.

## 5.39.29

### Patch Changes

- [#2734](https://github.com/marko-js/marko/pull/2734) [`b6ba333`](https://github.com/marko-js/marko/commit/b6ba333ee289ff27a549d1a2ea60b06338cb7ef5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade all deps. Fix support for [discard binding proposal](https://github.com/tc39/proposal-discard-binding).

## 5.39.28

### Patch Changes

- [#2715](https://github.com/marko-js/marko/pull/2715) [`e60a20f`](https://github.com/marko-js/marko/commit/e60a20f7e2dcbdb2dcfa45bc15f2901ffd0443c7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove script tag definition that caused a conflict when in interop mode.

- [#2715](https://github.com/marko-js/marko/pull/2715) [`dc178ce`](https://github.com/marko-js/marko/commit/dc178ced9f75aac923f3c5b043aa40d62e8d0f4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move translator loading logic back into shared utility. Moving this out caused a regression for tools that call `getRuntimeEntryFiles` or `taglib.buildLookup` directly.

## 5.39.27

### Patch Changes

- [#2713](https://github.com/marko-js/marko/pull/2713) [`2d11230`](https://github.com/marko-js/marko/commit/2d11230f012397681f63071ea9b33b246b45f9ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using "util" module to improve browser compat of compiler.

## 5.39.26

### Patch Changes

- [#2707](https://github.com/marko-js/marko/pull/2707) [`89d0196`](https://github.com/marko-js/marko/commit/89d019678ecfb004af9b5892482d6af9d6178c4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix false positive interop checks.

## 5.39.25

### Patch Changes

- [#2705](https://github.com/marko-js/marko/pull/2705) [`75eaa9d`](https://github.com/marko-js/marko/commit/75eaa9d833f6711b5b60757ef02ca987fc310b01) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using process api in compiler to make it easier to load in environments without it.

## 5.39.24

### Patch Changes

- [#2703](https://github.com/marko-js/marko/pull/2703) [`f67361b`](https://github.com/marko-js/marko/commit/f67361bc52191c9092833438868f09bb583252e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Load interop translator by default if installed.

## 5.39.23

### Patch Changes

- [#2701](https://github.com/marko-js/marko/pull/2701) [`8f68b6e`](https://github.com/marko-js/marko/commit/8f68b6efc960a3e59f59cbb49c549a248a03a79f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression where explicitly passing in `undefined` for translator was not loading the default translator.

## 5.39.22

### Patch Changes

- [#2699](https://github.com/marko-js/marko/pull/2699) [`dc3ee34`](https://github.com/marko-js/marko/commit/dc3ee348e9b95c12bf74d4212a82756d7ad90a18) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid node:crypto - use custom hash algo for component ids.

## 5.39.21

### Patch Changes

- [#2696](https://github.com/marko-js/marko/pull/2696) [`eefa829`](https://github.com/marko-js/marko/commit/eefa829038b5bdd6edbbf95cef61e152e91ca9ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve internal module loading api. Ensure all taglib requires happen relative to project dir.

## 5.39.20

### Patch Changes

- [#2691](https://github.com/marko-js/marko/pull/2691) [`0758ae7`](https://github.com/marko-js/marko/commit/0758ae72e3a3da9fdf1dca37001aa6e8479655f9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where scriptlets with comments were being printed without brackets when printing the marko ast.

## 5.39.19

### Patch Changes

- [#2648](https://github.com/marko-js/marko/pull/2648) [`3b883d4`](https://github.com/marko-js/marko/commit/3b883d4d9729e5b13bb0e8d19850c087d0e8245f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where tags added from the translator were given lower priority than tags added by the core compiler.

## 5.39.18

### Patch Changes

- [#2636](https://github.com/marko-js/marko/pull/2636) [`dc748b4`](https://github.com/marko-js/marko/commit/dc748b4932c1db3f556d4fc898ab47911828b6b6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add parenthesized expressions to the list of computable values.

## 5.39.17

### Patch Changes

- [#2623](https://github.com/marko-js/marko/pull/2623) [`525345f`](https://github.com/marko-js/marko/commit/525345f4f71c53c00d7779a4c5d95fceaec3d33b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor getFile and getProgram handling to avoid circular references between babel-utils and babel-plugin code.

## 5.39.16

### Patch Changes

- [#2621](https://github.com/marko-js/marko/pull/2621) [`aad5a8d`](https://github.com/marko-js/marko/commit/aad5a8d9473d0add9093f84bd570af8d47e0a4db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose getProgram and getFile apis from @marko/compiler/babel-utils. Exposing it directly from the compiler was causing an issue with the website.

## 5.39.15

### Patch Changes

- [#2607](https://github.com/marko-js/marko/pull/2607) [`7110193`](https://github.com/marko-js/marko/commit/7110193bffa170a662549265c33996691f17453e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose getProgram and getFile apis for accessing the file/program of the active compilation.

## 5.39.14

### Patch Changes

- [#2589](https://github.com/marko-js/marko/pull/2589) [`765915a`](https://github.com/marko-js/marko/commit/765915ad423827bcdec6281413c59ecda173a80d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when using with latest version of babel.

## 5.39.13

### Patch Changes

- [#2534](https://github.com/marko-js/marko/pull/2534) [`cfca41a`](https://github.com/marko-js/marko/commit/cfca41ac8c571d1fecb3b889df5eead1dfe06130) Thanks [@rturnq](https://github.com/rturnq)! - Add support for tag varaible hoisting

## 5.39.12

### Patch Changes

- [#2485](https://github.com/marko-js/marko/pull/2485) [`09c0558`](https://github.com/marko-js/marko/commit/09c0558a1b26df2d828d56bd853f885a17683e38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure Marko 5 renderBodies are serialized properly across the compat layer.

## 5.39.11

### Patch Changes

- [#2470](https://github.com/marko-js/marko/pull/2470) [`218c436`](https://github.com/marko-js/marko/commit/218c43674e478062cdbc0fcbaef0dc13cd79107f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tags / class api interop layer for destroyed tags.

## 5.39.10

### Patch Changes

- [#2453](https://github.com/marko-js/marko/pull/2453) [`b4d73b0`](https://github.com/marko-js/marko/commit/b4d73b0ab2ca2e07ec27172015ce7dd68ad1312f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose @marko/compiler/babel-utils as a top level file for legacy resolvers.

## 5.39.9

### Patch Changes

- [#2451](https://github.com/marko-js/marko/pull/2451) [`602eaad`](https://github.com/marko-js/marko/commit/602eaad0a48047b2fb678b8e77d6b345a0930b8d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid swallowing errors when resolved paths in marko.json files could not be resolve (now leaves the value as is, previously would ignore the path).

- [#2449](https://github.com/marko-js/marko/pull/2449) [`6cf4978`](https://github.com/marko-js/marko/commit/6cf4978d765914e1d1c3ee62a3c691ce20c4903b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support aggregate errors when final error is a HTMLJS parser error.

## 5.39.8

### Patch Changes

- [#2445](https://github.com/marko-js/marko/pull/2445) [`b12d7a9`](https://github.com/marko-js/marko/commit/b12d7a9b76dd9fca89ed717b8491b08d5e927fe0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add engines field to package.json

## 5.39.7

### Patch Changes

- [#2438](https://github.com/marko-js/marko/pull/2438) [`4b6c613`](https://github.com/marko-js/marko/commit/4b6c6135badad6db7e4a8f0f59fb005ed66b04fa) Thanks [@mlrawlings](https://github.com/mlrawlings)! - use tags/ instead of components/ for runtime-tags

- [#2439](https://github.com/marko-js/marko/pull/2439) [`8ebe566`](https://github.com/marko-js/marko/commit/8ebe566854179ad8cf8cfca7858d607ab208c01e) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix: remove duplicate imports of compat runtime

## 5.39.6

### Patch Changes

- [#2434](https://github.com/marko-js/marko/pull/2434) [`6a235a8`](https://github.com/marko-js/marko/commit/6a235a88813cd45a8704060e4fac3ed82c2f3437) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve registry id normalization.

## 5.39.5

### Patch Changes

- [#2426](https://github.com/marko-js/marko/pull/2426) [`2142dfd`](https://github.com/marko-js/marko/commit/2142dfd05d6b6ebc5f55883ca13a15847cdb07fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use statement parsing for script tag to improve sourcemap accuracy.

- [#2426](https://github.com/marko-js/marko/pull/2426) [`2142dfd`](https://github.com/marko-js/marko/commit/2142dfd05d6b6ebc5f55883ca13a15847cdb07fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where negative sourcemap offets leaning to the previous line were outputting incorrect values.

## 5.39.4

### Patch Changes

- [`e60bd4f`](https://github.com/marko-js/marko/commit/e60bd4fd25ccee475dad49195fca64024a6164bf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect filepath for marko babel transform.

## 5.39.3

### Patch Changes

- [#2420](https://github.com/marko-js/marko/pull/2420) [`4a980fe`](https://github.com/marko-js/marko/commit/4a980fe444299f095f0f423767d5340e15c33682) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix publish alias issue.

## 5.39.2

### Patch Changes

- [#2418](https://github.com/marko-js/marko/pull/2418) [`00e7392`](https://github.com/marko-js/marko/commit/00e7392361a17f49345400d53644bcee13e9b375) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when parsing embedded script code with negative offset locations.

## 5.39.1

### Patch Changes

- [#2416](https://github.com/marko-js/marko/pull/2416) [`619c87f`](https://github.com/marko-js/marko/commit/619c87faeebc31f6885bbb868fc89bab8a90ebea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix package json repository config.

## 5.39.0

### Minor Changes

- [#2408](https://github.com/marko-js/marko/pull/2408) [`2be37f7`](https://github.com/marko-js/marko/commit/2be37f72d3030621e2f85b6615731a5af24e0211) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Merge translator packages into their respective runtime packages.

## 5.38.5

### Patch Changes

- [#2404](https://github.com/marko-js/marko/pull/2404) [`fbc0cef`](https://github.com/marko-js/marko/commit/fbc0cefb860cd91142231df04c05b7e4c0d1b1ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade all dependencies. Fix support for latest babel version.

- Updated dependencies [[`fbc0cef`](https://github.com/marko-js/marko/commit/fbc0cefb860cd91142231df04c05b7e4c0d1b1ee)]:
  - @marko/babel-utils@6.6.3

## 5.38.4

### Patch Changes

- [#2401](https://github.com/marko-js/marko/pull/2401) [`46f8d7c`](https://github.com/marko-js/marko/commit/46f8d7cfba231d1ab724fec83f07d1192d5d4d7f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for tags API script tag.

- Updated dependencies [[`032afa1`](https://github.com/marko-js/marko/commit/032afa125b19969346639ac99ae9740521d0c3a2)]:
  - @marko/babel-utils@6.6.2

## 5.38.3

### Patch Changes

- [#2395](https://github.com/marko-js/marko/pull/2395) [`00cc3fb`](https://github.com/marko-js/marko/commit/00cc3fbe934d96a644175cc86cd72221131a884d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where lasso manifest file paths were not being provided correctly for lasso-marko.

## 5.38.2

### Patch Changes

- [#2387](https://github.com/marko-js/marko/pull/2387) [`8e67da0`](https://github.com/marko-js/marko/commit/8e67da0f725ad5074a1bf933cb75ca569d21f2d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with an attribute tag containing only a spread.

## 5.38.1

### Patch Changes

- [#2383](https://github.com/marko-js/marko/pull/2383) [`133b562`](https://github.com/marko-js/marko/commit/133b562c19081402330e4054eabc49a4ce635274) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Partially revert #2380 which was causing non idempotent builds.

- Updated dependencies [[`133b562`](https://github.com/marko-js/marko/commit/133b562c19081402330e4054eabc49a4ce635274)]:
  - @marko/babel-utils@6.6.1

## 5.38.0

### Minor Changes

- [#2380](https://github.com/marko-js/marko/pull/2380) [`c5d2b48`](https://github.com/marko-js/marko/commit/c5d2b4871e9dab7037a624681d0161b72fdc799d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Replace `optimizeKnownTemplates` with a better an simpler `optimizeRegistryId` api.

### Patch Changes

- Updated dependencies [[`c5d2b48`](https://github.com/marko-js/marko/commit/c5d2b4871e9dab7037a624681d0161b72fdc799d)]:
  - @marko/babel-utils@6.6.0

## 5.37.26

### Patch Changes

- [#2368](https://github.com/marko-js/marko/pull/2368) [`bb44af0`](https://github.com/marko-js/marko/commit/bb44af04b1ad29d14200ff5cff26b27a39ce446e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with "package: " deps (used for lasso) not being hoisted when building the hydrate output.

## 5.37.25

### Patch Changes

- [#2367](https://github.com/marko-js/marko/pull/2367) [`c8e943d`](https://github.com/marko-js/marko/commit/c8e943d30ea621356b14ce5a2bf8c040f9d41f82) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ignore errors from child template analysis (assume child will be compiled after imported anyway).

- [#2365](https://github.com/marko-js/marko/pull/2365) [`894d0d0`](https://github.com/marko-js/marko/commit/894d0d05daddee107640f83bcd8a11f46b4e359b) Thanks [@rturnq](https://github.com/rturnq)! - Expose globalConfig and fix config default export

- Updated dependencies [[`c8e943d`](https://github.com/marko-js/marko/commit/c8e943d30ea621356b14ce5a2bf8c040f9d41f82)]:
  - @marko/babel-utils@6.5.13

## 5.37.24

### Patch Changes

- [#2358](https://github.com/marko-js/marko/pull/2358) [`76951d8`](https://github.com/marko-js/marko/commit/76951d887d02e6f0dd3f0fe1345721d4a94a0069) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Always use MarkoTagBody AST nodes for control flow (even with attribute tags). This fixes a regression with the @marko/tags-api-preview and is more accurate to what is actually happening, especially from a variable scoping perspective.

- Updated dependencies [[`76951d8`](https://github.com/marko-js/marko/commit/76951d887d02e6f0dd3f0fe1345721d4a94a0069)]:
  - @marko/babel-utils@6.5.12

## 5.37.23

### Patch Changes

- [#2346](https://github.com/marko-js/marko/pull/2346) [`8ec88ff`](https://github.com/marko-js/marko/commit/8ec88fff87ef40ce19aba8992e075a839a61683e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Switch back to using babels startIndex api since the regression has been fixed.

- [#2344](https://github.com/marko-js/marko/pull/2344) [`bafeac1`](https://github.com/marko-js/marko/commit/bafeac1db6acc73e5c38ade2a078485df28670b8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize circular reference child template analysis.

- Updated dependencies [[`8ec88ff`](https://github.com/marko-js/marko/commit/8ec88fff87ef40ce19aba8992e075a839a61683e), [`bafeac1`](https://github.com/marko-js/marko/commit/bafeac1db6acc73e5c38ade2a078485df28670b8)]:
  - @marko/babel-utils@6.5.10

## 5.37.22

### Patch Changes

- [#2342](https://github.com/marko-js/marko/pull/2342) [`8e07673`](https://github.com/marko-js/marko/commit/8e07673ca07cc83d9910c68ff8359264015c28d1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make attribute tags a property on the MarkoTag AST and refactor how attribute tags are translated.

- Updated dependencies [[`8e07673`](https://github.com/marko-js/marko/commit/8e07673ca07cc83d9910c68ff8359264015c28d1)]:
  - @marko/babel-utils@6.5.9

## 5.37.21

### Patch Changes

- [#2338](https://github.com/marko-js/marko/pull/2338) [`033adb9`](https://github.com/marko-js/marko/commit/033adb92de3e40f24614e0de9d438f6390843a84) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure that errors discovered while loading optional module level taglibs are forwarded through the onError api.

## 5.37.20

### Patch Changes

- [#2334](https://github.com/marko-js/marko/pull/2334) [`212fbd0`](https://github.com/marko-js/marko/commit/212fbd063d046d865bb3e8f996db91060b6651b2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - TypeScript dependency fix

- [#2337](https://github.com/marko-js/marko/pull/2337) [`ea95de1`](https://github.com/marko-js/marko/commit/ea95de1deaaa03bf2bc57b2518954084dbc1442f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid babel `startColumn` api until https://github.com/babel/babel/pull/16936 is merged.

- Updated dependencies [[`ea95de1`](https://github.com/marko-js/marko/commit/ea95de1deaaa03bf2bc57b2518954084dbc1442f)]:
  - @marko/babel-utils@6.5.8

## 5.37.19

### Patch Changes

- [#2324](https://github.com/marko-js/marko/pull/2324) [`4776e33`](https://github.com/marko-js/marko/commit/4776e334ed8f4f70559042d28007dfa447942693) Thanks [@rturnq](https://github.com/rturnq)! - Allow child template analysis on manually imported tags in translator-default and optimize direct reference of imported tag

## 5.37.18

### Patch Changes

- [#2322](https://github.com/marko-js/marko/pull/2322) [`420405d`](https://github.com/marko-js/marko/commit/420405db952fcedafed0cb48d86620ca53bb2f1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove the default cache auto clearing behavior.
  Previously the default compiler "cache" was cleared every setImmediate. This was to support server hot reloading in apps using `Lasso` (and `browser-refresh`). Since we brought back support for `browser-refresh` in the Marko package we now clear this cache when browser-refresh triggers a change making the default cache clearing redundant.

## 5.37.17

### Patch Changes

- [#2320](https://github.com/marko-js/marko/pull/2320) [`13b3270`](https://github.com/marko-js/marko/commit/13b32707ed673dd3dabe6dfdb90fcf5a19448776) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize how style and script tags are diffed (similar to textarea) where the text nodes are concatenated and diffed as a whole.

- [#2320](https://github.com/marko-js/marko/pull/2320) [`a9da4d6`](https://github.com/marko-js/marko/commit/a9da4d64cf8116867ea80150f10c4dc8a45a0c98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression from #2138 which caused nullable native dynamic tags with body contents to not output the end tag. 😱

## 5.37.16

### Patch Changes

- [#2318](https://github.com/marko-js/marko/pull/2318) [`1dbb189`](https://github.com/marko-js/marko/commit/1dbb189976ef56a28252fbf7da95ac18a3eadaf6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where a null able native tag with no body content (eg `<${show && "div}/>`) was incorrectly outputting a fragment for the body content (which did not exist).

## 5.37.15

### Patch Changes

- [#2310](https://github.com/marko-js/marko/pull/2310) [`f06d4b0`](https://github.com/marko-js/marko/commit/f06d4b0559c3fbb3af67773c70b3aab25278b0ca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid babel compiler assert api to fix a regression.

- Updated dependencies [[`f06d4b0`](https://github.com/marko-js/marko/commit/f06d4b0559c3fbb3af67773c70b3aab25278b0ca)]:
  - @marko/babel-utils@6.5.7

## 5.37.14

### Patch Changes

- [#2303](https://github.com/marko-js/marko/pull/2303) [`e6d117b`](https://github.com/marko-js/marko/commit/e6d117b67a3099ab0a29248d189de7b37b9d3d8a) Thanks [@rturnq](https://github.com/rturnq)! - Add frame property to compile errors

## 5.37.13

### Patch Changes

- [#2300](https://github.com/marko-js/marko/pull/2300) [`d45f91a`](https://github.com/marko-js/marko/commit/d45f91a5e0fff686cac7b7daf29deb60a6a1ffd7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where legacy compat `w-bind` directives were being incorrectly optimized as static vdom.

## 5.37.12

### Patch Changes

- [#2298](https://github.com/marko-js/marko/pull/2298) [`c01d83f`](https://github.com/marko-js/marko/commit/c01d83fb2617443a7dc03eb3b43a2f7752754a45) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with the "ignoreUnrecognizedTags" compiler option being used with dynamic tags that have attribute tags.

- [#2298](https://github.com/marko-js/marko/pull/2298) [`cfff311`](https://github.com/marko-js/marko/commit/cfff3111148a43f58c7d2b78f679c09c04d429b5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Removes the debug mode dom manipulation warning since chrome dropped the api's that allowed us to get useful stack traces.

## 5.37.11

### Patch Changes

- [#2296](https://github.com/marko-js/marko/pull/2296) [`81c5c0e`](https://github.com/marko-js/marko/commit/81c5c0e0436dc694f09c722f2103bfdc9cb3844f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues related to recent babel changes.

- [#2296](https://github.com/marko-js/marko/pull/2296) [`81c5c0e`](https://github.com/marko-js/marko/commit/81c5c0e0436dc694f09c722f2103bfdc9cb3844f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve support for @marko/compat.

- Updated dependencies [[`81c5c0e`](https://github.com/marko-js/marko/commit/81c5c0e0436dc694f09c722f2103bfdc9cb3844f), [`81c5c0e`](https://github.com/marko-js/marko/commit/81c5c0e0436dc694f09c722f2103bfdc9cb3844f)]:
  - @marko/babel-utils@6.5.6

## 5.37.10

### Patch Changes

- [#2294](https://github.com/marko-js/marko/pull/2294) [`c600610`](https://github.com/marko-js/marko/commit/c6006102479d8d10ffd1f18d13b8c607fbabd177) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with comment nodes in unescaped html by bringing back virtual comment nodes.

## 5.37.9

### Patch Changes

- [#2286](https://github.com/marko-js/marko/pull/2286) [`55338b5`](https://github.com/marko-js/marko/commit/55338b52969817b63c90ea84f30246ad0b94b6f9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize template literal printing in html output.

## 5.37.8

### Patch Changes

- [#2284](https://github.com/marko-js/marko/pull/2284) [`d0723d3`](https://github.com/marko-js/marko/commit/d0723d398338d86b48524e230fe24d93d62ee19a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix off by one issue for static statement sourcemaps (eg import) and for concise mode tags.

- Updated dependencies [[`d0723d3`](https://github.com/marko-js/marko/commit/d0723d398338d86b48524e230fe24d93d62ee19a)]:
  - @marko/babel-utils@6.5.5

## 5.37.7

### Patch Changes

- [#2282](https://github.com/marko-js/marko/pull/2282) [`32e2eff`](https://github.com/marko-js/marko/commit/32e2eff5c3ecdcb36f7b6ed98ea2a1e705538a29) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve handling of sourcemaps for inline style blocks and tags.

- Updated dependencies [[`32e2eff`](https://github.com/marko-js/marko/commit/32e2eff5c3ecdcb36f7b6ed98ea2a1e705538a29)]:
  - @marko/babel-utils@6.5.4

## 5.37.6

### Patch Changes

- [#2277](https://github.com/marko-js/marko/pull/2277) [`ce88d81`](https://github.com/marko-js/marko/commit/ce88d8194f98b4010032634f5427021810f6acdb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix "off by one" issue with source location information when the index was at the start of the line.

- Updated dependencies [[`ce88d81`](https://github.com/marko-js/marko/commit/ce88d8194f98b4010032634f5427021810f6acdb)]:
  - @marko/babel-utils@6.5.3

## 5.37.5

### Patch Changes

- [#2274](https://github.com/marko-js/marko/pull/2274) [`5cea7d6`](https://github.com/marko-js/marko/commit/5cea7d65ead9b58d7d7d244078d279d561fd3ea7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize javascript parsing helpers to pass in start line / column information to babel rather than faking it with whitespace.

  For large templates this can have a significant impact on parsing performance.

- Updated dependencies [[`5cea7d6`](https://github.com/marko-js/marko/commit/5cea7d65ead9b58d7d7d244078d279d561fd3ea7)]:
  - @marko/babel-utils@6.5.2

## 5.37.4

### Patch Changes

- [#2252](https://github.com/marko-js/marko/pull/2252) [`bfe85d1`](https://github.com/marko-js/marko/commit/bfe85d18772f244abfced05d7cde5698b7e077ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When loading a taglib, always process exports field if inside node_modules folder.

- [#2252](https://github.com/marko-js/marko/pull/2252) [`339c28d`](https://github.com/marko-js/marko/commit/339c28dd590dc15b6a1011f38411809060f1a4ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow diagnostic fixes in parse stage.

- Updated dependencies [[`339c28d`](https://github.com/marko-js/marko/commit/339c28dd590dc15b6a1011f38411809060f1a4ba)]:
  - @marko/babel-utils@6.5.1

## 5.37.3

### Patch Changes

- [#2248](https://github.com/marko-js/marko/pull/2248) [`0ced6e1`](https://github.com/marko-js/marko/commit/0ced6e17c24808586bd24f025d77cfb3c391ea2e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix typo in upgrade docs and adding missing `browser-refresh` module.

## 5.37.2

### Patch Changes

- [#2246](https://github.com/marko-js/marko/pull/2246) [`a699cd9`](https://github.com/marko-js/marko/commit/a699cd9434996b8da0a14acba39fd1db03c0329a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Misc backward compat improvements:
  - Expose `marko/browser-refresh` as a noop
  - Allow translators to specify "optional" taglibs to load if they're installed (used for automatically loading compat taglibs)
  - `marko/node-require` legacy require hook now disables user babel transforms by default
  - Allow `<macro>` tag instances to use tag arguments syntax

## 5.37.1

### Patch Changes

- [#2244](https://github.com/marko-js/marko/pull/2244) [`934dc13`](https://github.com/marko-js/marko/commit/934dc13972b14b6cc9511ae19db70f5b74a366b5) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Allow mixing comments with attr tags

## 5.37.0

### Minor Changes

- [#2238](https://github.com/marko-js/marko/pull/2238) [`a741f36`](https://github.com/marko-js/marko/commit/a741f36e60583a2403a912627765c3ec2aa824e5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add new optimizedRegistryIds compiler option

### Patch Changes

- Updated dependencies [[`a741f36`](https://github.com/marko-js/marko/commit/a741f36e60583a2403a912627765c3ec2aa824e5)]:
  - @marko/babel-utils@6.5.0

## 5.36.2

### Patch Changes

- [#2232](https://github.com/marko-js/marko/pull/2232) [`a67e1c4`](https://github.com/marko-js/marko/commit/a67e1c42b04ede5d9b9ef3cb2f8e21bedd2f004f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where the `ignoreUnrecognizedTags` compiler option was incorrectly escaping attribute tags for recognized tags that did not explicitly define their attribute tags in a marko.json

## 5.36.1

### Patch Changes

- [#2217](https://github.com/marko-js/marko/pull/2217) [`4fc4614`](https://github.com/marko-js/marko/commit/4fc46149ae046dd0fac0e7cc7e904b188f616f7f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where element keys could be different because of hoisted const elements not always being keyed. This could cause a hydration issue since the server and client compilations would not agree on the keys.

## 5.36.0

### Minor Changes

- [#2214](https://github.com/marko-js/marko/pull/2214) [`2d0a566`](https://github.com/marko-js/marko/commit/2d0a566a569e0d8caab2fd9abc960e6810e29b56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Using event handlers now causes a template to become an implicit component or split component (depending on if a string event handler is used).

## 5.35.14

### Patch Changes

- [#2212](https://github.com/marko-js/marko/pull/2212) [`a1a91a4`](https://github.com/marko-js/marko/commit/a1a91a474853a4b6dc31217d374ee0e7e1179cec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues related to hydrating sections under a native tag with the `no-update` directive.

## 5.35.13

### Patch Changes

- [#2210](https://github.com/marko-js/marko/pull/2210) [`7d1bbdb`](https://github.com/marko-js/marko/commit/7d1bbdb9af63164448697ceb20490ee0776bc70f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - I completely messed up the release of https://github.com/marko-js/marko/pull/2205, this fixes that.

## 5.35.12

### Patch Changes

- [`c8fe951`](https://github.com/marko-js/marko/commit/c8fe951813bf6c7d11e581faf9e43522ae76ae98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Bump compiler and translator to pull in Marko runtime changes.

## 5.35.11

### Patch Changes

- [#2190](https://github.com/marko-js/marko/pull/2190) [`638ca07`](https://github.com/marko-js/marko/commit/638ca07db382345c26f90247115eef13394e9905) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update dependencies

- Updated dependencies [[`638ca07`](https://github.com/marko-js/marko/commit/638ca07db382345c26f90247115eef13394e9905)]:
  - @marko/babel-utils@6.4.3

## 5.35.10

### Patch Changes

- [#2187](https://github.com/marko-js/marko/pull/2187) [`fe344b0`](https://github.com/marko-js/marko/commit/fe344b00041677f40ce49d03c0fb283322a1c898) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix some tags/class interop issues.

## 5.35.9

### Patch Changes

- [#2182](https://github.com/marko-js/marko/pull/2182) [`1fa3b05`](https://github.com/marko-js/marko/commit/1fa3b056006d5d0e3ac221b5b4a18b78de5add21) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support tracking the "input" using babels scope analysis.

## 5.35.8

### Patch Changes

- [#2180](https://github.com/marko-js/marko/pull/2180) [`a8bfb50`](https://github.com/marko-js/marko/commit/a8bfb50d7617d338c8e6b11c3f18cbb4829a5cba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where vdom optimizer was including elements with user key attributes.

## 5.35.7

### Patch Changes

- [#2173](https://github.com/marko-js/marko/pull/2173) [`614f432`](https://github.com/marko-js/marko/commit/614f432bfeab93eb35c23d6e378e914b27540f7f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression where hydrate dependencies had the incorrect resolved path if they were in node_modules.

## 5.35.6

### Patch Changes

- [`409ef4e`](https://github.com/marko-js/marko/commit/409ef4e76d680b6e4202658fdf9567c663898d8b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression where hydrate entry files had incorrect relative paths.

## 5.35.5

### Patch Changes

- [#2164](https://github.com/marko-js/marko/pull/2164) [`08823b9`](https://github.com/marko-js/marko/commit/08823b916b0aca172edeaba86b632a4cf5462a8a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with interop translator not outputting correct hydrate entry code.

- Updated dependencies [[`08823b9`](https://github.com/marko-js/marko/commit/08823b916b0aca172edeaba86b632a4cf5462a8a)]:
  - @marko/babel-utils@6.4.2

## 5.35.4

### Patch Changes

- [#2150](https://github.com/marko-js/marko/pull/2150) [`7ef2b89`](https://github.com/marko-js/marko/commit/7ef2b8956982455953f3c1180b2f9094ca489e52) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose all files from compiler exports.

## 5.35.3

### Patch Changes

- [#2148](https://github.com/marko-js/marko/pull/2148) [`b095755`](https://github.com/marko-js/marko/commit/b09575529493039ade02d9c35bcf21d5d4e6ef1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with interop translator loading init-components tag.

## 5.35.2

### Patch Changes

- [#2140](https://github.com/marko-js/marko/pull/2140) [`4a1db86`](https://github.com/marko-js/marko/commit/4a1db8683d6c67fcff1bdbdaa76ab907c8b09170) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Some packages rely on a `@marko/compiler/package` entry point existing, adds back that export.

## 5.35.1

### Patch Changes

- [#2138](https://github.com/marko-js/marko/pull/2138) [`105c26b`](https://github.com/marko-js/marko/commit/105c26bd4f7f37bd6073e4795b01b83d31ecda06) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with package json src/dist override script.

- Updated dependencies [[`105c26b`](https://github.com/marko-js/marko/commit/105c26bd4f7f37bd6073e4795b01b83d31ecda06)]:
  - @marko/babel-utils@6.4.1

## 5.35.0

### Minor Changes

- [#2004](https://github.com/marko-js/marko/pull/2004) [`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Release alpha of tags api translator/runtime.

- [#2004](https://github.com/marko-js/marko/pull/2004) [`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Add `mount` api for client rendered components and expose `Symbol.asyncIterator` for server rendered components.

### Patch Changes

- Updated dependencies [[`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d), [`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d)]:
  - @marko/babel-utils@6.4.0

## 5.34.7

### Patch Changes

- [#2115](https://github.com/marko-js/marko/pull/2115) [`a55fb06`](https://github.com/marko-js/marko/commit/a55fb06ec638eb830eb72c71cb766fc05b6ea8cb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve nested attribute tag handling with scriptlets.

## 5.34.6

### Patch Changes

- [#2085](https://github.com/marko-js/marko/pull/2085) [`d82b21e`](https://github.com/marko-js/marko/commit/d82b21e8f505c5006d3781cf9056743dd9972fe1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve compile error output.

## 5.34.5

### Patch Changes

- [#2079](https://github.com/marko-js/marko/pull/2079) [`2976dfa`](https://github.com/marko-js/marko/commit/2976dfac56c592dfd80ea79c6ea0e1389346f44c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where additional exports were being removed when stripping typescript types.

## 5.34.4

### Patch Changes

- [#2076](https://github.com/marko-js/marko/pull/2076) [`69b3ff5`](https://github.com/marko-js/marko/commit/69b3ff57c829418946e05c13b644a5560f589086) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade all package deps to latest

- Updated dependencies [[`69b3ff5`](https://github.com/marko-js/marko/commit/69b3ff57c829418946e05c13b644a5560f589086)]:
  - @marko/babel-utils@6.3.5

## 5.34.3

### Patch Changes

- [#2074](https://github.com/marko-js/marko/pull/2074) [`bf23c566fac02f4e2991be357a95483663493b3f`](https://github.com/marko-js/marko/commit/bf23c566fac02f4e2991be357a95483663493b3f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade package lock and built types.

## 5.34.2

### Patch Changes

- [#2069](https://github.com/marko-js/marko/pull/2069) [`977d69078`](https://github.com/marko-js/marko/commit/977d690784f1d97acb3494bb822fa852c1380685) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with printing variable declarations with multiple variables.

## 5.34.1

### Patch Changes

- [#2064](https://github.com/marko-js/marko/pull/2064) [`5e294103f`](https://github.com/marko-js/marko/commit/5e294103f78642b8a44887a1569ffd0eabcf6821) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix sourcemaps

## 5.34.0

### Minor Changes

- [#2062](https://github.com/marko-js/marko/pull/2062) [`436ace040`](https://github.com/marko-js/marko/commit/436ace040b73d11908911d60c10845b6e99e8eca) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add "exports" to marko.json

## 5.33.8

### Patch Changes

- [#2060](https://github.com/marko-js/marko/pull/2060) [`648a94928`](https://github.com/marko-js/marko/commit/648a94928f662b04634a61395d5d48a956a8ff36) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose meta data about which child Marko templates were analyzed for a given compilation.

- [#2059](https://github.com/marko-js/marko/pull/2059) [`aed88284b`](https://github.com/marko-js/marko/commit/aed88284b8b3c68965f70b6bdf9412c7100c5df5) Thanks [@LuLaValva](https://github.com/LuLaValva)! - fix AST types

- Updated dependencies [[`648a94928`](https://github.com/marko-js/marko/commit/648a94928f662b04634a61395d5d48a956a8ff36)]:
  - @marko/babel-utils@6.3.4

## 5.33.7

### Patch Changes

- [#2056](https://github.com/marko-js/marko/pull/2056) [`84f443d60`](https://github.com/marko-js/marko/commit/84f443d60539cc1b3382c6b16da4061070f97aca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when the Marko hot-reload runtime is loaded in native esm

## 5.33.6

### Patch Changes

- [#2054](https://github.com/marko-js/marko/pull/2054) [`1c5eccadf`](https://github.com/marko-js/marko/commit/1c5eccadf8d968552dbe8756905009107d783718) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression with @marko/babel-utils not exposing new parse helpers.

- Updated dependencies [[`1c5eccadf`](https://github.com/marko-js/marko/commit/1c5eccadf8d968552dbe8756905009107d783718)]:
  - @marko/babel-utils@6.3.3

## 5.33.5

### Patch Changes

- [#2051](https://github.com/marko-js/marko/pull/2051) [`5354d4411`](https://github.com/marko-js/marko/commit/5354d44112c56fcbbd7f44dd3bf91be1e5a7747c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - add ts to ast

- Updated dependencies [[`5354d4411`](https://github.com/marko-js/marko/commit/5354d44112c56fcbbd7f44dd3bf91be1e5a7747c)]:
  - @marko/babel-utils@6.3.2

## 5.33.4

### Patch Changes

- [#2049](https://github.com/marko-js/marko/pull/2049) [`1554b1e1e`](https://github.com/marko-js/marko/commit/1554b1e1e53a75980af0b238cc27bed5ddfa215a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow `template.marko` to act as `index.marko` for backword compat with v4/v3.

## 5.33.3

### Patch Changes

- [#2042](https://github.com/marko-js/marko/pull/2042) [`447104632`](https://github.com/marko-js/marko/commit/44710463258999ad037febef10264e32f3291157) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When compiling async, prefer using the async babel api for loading babel config files.

## 5.33.2

### Patch Changes

- [#2038](https://github.com/marko-js/marko/pull/2038) [`71a227a5f`](https://github.com/marko-js/marko/commit/71a227a5ff8b16c0bb983e082f28280518f712ce) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where using the longhand nested attribute tag syntax in a marko.json with a `target-property` defined was not registering the alias as a known attribute, leading to compile errors.

## 5.33.1

### Patch Changes

- [#2020](https://github.com/marko-js/marko/pull/2020) [`6a4e947b5`](https://github.com/marko-js/marko/commit/6a4e947b5ac9944e61d7871d314a6325a0522d1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure .marko files are resolved for legacy renderer taglib configs.

## 5.33.0

### Minor Changes

- [#2012](https://github.com/marko-js/marko/pull/2012) [`6ba268c84`](https://github.com/marko-js/marko/commit/6ba268c841631b3ed36964c8f532e543885ad4f5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support registering a taglib in the compiler by just passing in a module id.

## 5.32.0

### Minor Changes

- [#2006](https://github.com/marko-js/marko/pull/2006) [`b2e70bc45`](https://github.com/marko-js/marko/commit/b2e70bc45006a8cccfa61ac99bbca40a71d05fd1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add compute node helper to replace babels `evaluate` helper. This helper is less aggressive and doesn't suffer from the false positives that popped up with babels version.

### Patch Changes

- Updated dependencies [[`b2e70bc45`](https://github.com/marko-js/marko/commit/b2e70bc45006a8cccfa61ac99bbca40a71d05fd1)]:
  - @marko/babel-utils@6.3.0

## 5.31.2

### Patch Changes

- [#2001](https://github.com/marko-js/marko/pull/2001) [`037a6ce67`](https://github.com/marko-js/marko/commit/037a6ce67088d63dcdc67a8b5bd02c10cf38b64e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve some typings for the compiler apis.

- Updated dependencies [[`037a6ce67`](https://github.com/marko-js/marko/commit/037a6ce67088d63dcdc67a8b5bd02c10cf38b64e)]:
  - @marko/babel-utils@6.2.1

## 5.31.1

### Patch Changes

- [#1997](https://github.com/marko-js/marko/pull/1997) [`2afa3f6e6`](https://github.com/marko-js/marko/commit/2afa3f6e61ca262debde88bc11400a6ba97a2f19) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure source maps are loaded in dev mode when using the @marko/register hook.

## 5.31.0

### Minor Changes

- [#1996](https://github.com/marko-js/marko/pull/1996) [`d93037843`](https://github.com/marko-js/marko/commit/d930378434279451b0113ae6a268304063b037f4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move <macro> tag validation to the translate phase and expose new utilities for working with macros in @marko/babel-utils. This allows for migration/transformer/etc compiler hooks to better work with <macro>'s.

### Patch Changes

- Updated dependencies [[`d93037843`](https://github.com/marko-js/marko/commit/d930378434279451b0113ae6a268304063b037f4)]:
  - @marko/babel-utils@6.2.0

## 5.30.3

### Patch Changes

- [#1992](https://github.com/marko-js/marko/pull/1992) [`1bc993012`](https://github.com/marko-js/marko/commit/1bc993012375315a6cbda3eed75291abf821de6b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression which would happen if tools tried to "delete" the `loc` property on error instances returned from Marko. This property is now configurable and can be deleted again.

## 5.30.2

### Patch Changes

- [#1990](https://github.com/marko-js/marko/pull/1990) [`a54a23794`](https://github.com/marko-js/marko/commit/a54a2379487fd20e6598d5fdfc7c7dbe0f644e8b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Change the stack frame for error messages generated by the compiler to work better with how node prints error messages.

## 5.30.1

### Patch Changes

- [#1987](https://github.com/marko-js/marko/pull/1987) [`8bf5cb1f0`](https://github.com/marko-js/marko/commit/8bf5cb1f097769c835a452ff4bbea67a6c741810) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When duplicate taglib entries are found and merged, nullish values are now ignored. This means if you specify a property in a taglib it will not be unset by another (merged) taglib.

- [#1986](https://github.com/marko-js/marko/pull/1986) [`1b29b859f`](https://github.com/marko-js/marko/commit/1b29b859fb0876d9a8d0d7bba44d08f77f1706bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where `module-code` entries were not properly checking the expected module output (causing them to always output esm). This was previously fine due to the cjs conversion plugin running for these, however a recent change caused that plugin to no longer run for these files since (which should have been unnecessary, except for that they had the incorrect check).

## 5.30.0

### Minor Changes

- [#1984](https://github.com/marko-js/marko/pull/1984) [`c6e2d0655`](https://github.com/marko-js/marko/commit/c6e2d06554166daa8eefe34121323413cf2d9cb1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow migrator as a tag entry file.

### Patch Changes

- Updated dependencies [[`c6e2d0655`](https://github.com/marko-js/marko/commit/c6e2d06554166daa8eefe34121323413cf2d9cb1)]:
  - @marko/babel-utils@6.1.0

## 5.29.0

### Minor Changes

- [#1980](https://github.com/marko-js/marko/pull/1980) [`9d3b34eef`](https://github.com/marko-js/marko/commit/9d3b34eefa2d0d9f9b27b9635950360b62be2f1f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow parse errors to be recovered from by migrations. This adds a new ast node type of MarkoParseError.
  MarkoParseError nodes can be removed during the migration stage to handle legacy syntaxes. Any MarkoParseError
  left in the AST at the end of the migration phase will throw an error similar to what it would have previously
  thrown synchronously.

  This also means that all parse errors can be surfaced as an aggregate error instead of bailing on the first
  parse error. When the compiler is ran with `errorRecovery: true` these errors become diagnostics instead of
  being thrown.

### Patch Changes

- Updated dependencies [[`9d3b34eef`](https://github.com/marko-js/marko/commit/9d3b34eefa2d0d9f9b27b9635950360b62be2f1f)]:
  - @marko/babel-utils@6.0.0

## 5.28.5

### Patch Changes

- [#1978](https://github.com/marko-js/marko/pull/1978) [`931a5d24b`](https://github.com/marko-js/marko/commit/931a5d24bbf77d7b29922f34d66d8ca7c42cea07) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoids loading babel config when compiler output is set to source or migrate.

## 5.28.4

### Patch Changes

- [#1976](https://github.com/marko-js/marko/pull/1976) [`7555a46a1`](https://github.com/marko-js/marko/commit/7555a46a19cee973b279fd582ffd51671490dc40) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where aggregate errors from the compiler were not exposing error objects (was exposing the raw diagnostics).

- [#1976](https://github.com/marko-js/marko/pull/1976) [`7555a46a1`](https://github.com/marko-js/marko/commit/7555a46a19cee973b279fd582ffd51671490dc40) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Include locations and original message for errors thrown from the compiler.

## 5.28.3

### Patch Changes

- [#1974](https://github.com/marko-js/marko/pull/1974) [`42f7b46e2`](https://github.com/marko-js/marko/commit/42f7b46e25168ef4998e9c3f6014f9b6e1234486) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run migration fixes synchronously.

- Updated dependencies [[`42f7b46e2`](https://github.com/marko-js/marko/commit/42f7b46e25168ef4998e9c3f6014f9b6e1234486)]:
  - @marko/babel-utils@5.22.1

## 5.28.2

### Patch Changes

- [#1972](https://github.com/marko-js/marko/pull/1972) [`897b8beba`](https://github.com/marko-js/marko/commit/897b8bebadbb08e0457fb959bd573cb2a5a4d593) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where error messages without a source location were losing their message

## 5.28.1

### Patch Changes

- [#1970](https://github.com/marko-js/marko/pull/1970) [`ce5c40c95`](https://github.com/marko-js/marko/commit/ce5c40c9570c3410f62a2c9feb635ee7c7e54799) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when outputting hydrate code with commonjs modules enabled.

## 5.28.0

### Minor Changes

- [#1968](https://github.com/marko-js/marko/pull/1968) [`70922e68e`](https://github.com/marko-js/marko/commit/70922e68e07578a867fff846e9bb623d64298e14) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for additional diagnostics emitted from the compiler.

### Patch Changes

- Updated dependencies [[`70922e68e`](https://github.com/marko-js/marko/commit/70922e68e07578a867fff846e9bb623d64298e14)]:
  - @marko/babel-utils@5.22.0

## 5.27.10

### Patch Changes

- [#1957](https://github.com/marko-js/marko/pull/1957) [`820fa12f4`](https://github.com/marko-js/marko/commit/820fa12f40f33abc1811f148441ff834cfe4654b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compiler config type definitions

## 5.27.9

### Patch Changes

- [#1955](https://github.com/marko-js/marko/pull/1955) [`ca9bfa2a2`](https://github.com/marko-js/marko/commit/ca9bfa2a2b16cecdbb269a8116b3186166b07061) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix type definition for MarkoTagBody AST.

## 5.27.8

### Patch Changes

- [#1949](https://github.com/marko-js/marko/pull/1949) [`7f6b65a4b`](https://github.com/marko-js/marko/commit/7f6b65a4b6d34dad6b4f6961be3b8766b7146e63) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use @internal module to host browser/worker remapped files. Improves support for some tools that don't work well with nested package.json files.

## 5.27.7

### Patch Changes

- [#1934](https://github.com/marko-js/marko/pull/1934) [`04d6fad6d`](https://github.com/marko-js/marko/commit/04d6fad6d599adc98d6f0ef00a5c44b4a4fc7485) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where types were not being stripped from the inline Marko component class.

## 5.27.6

### Patch Changes

- [#1929](https://github.com/marko-js/marko/pull/1929) [`c7a197a5c`](https://github.com/marko-js/marko/commit/c7a197a5c2e49e4b365d185d6e24ab431a61abc9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Adds strict typescript types for the native HTML tags.

## 5.27.5

### Patch Changes

- [`712f68062`](https://github.com/marko-js/marko/commit/712f68062326b5fb71073b691d1761d4ac71bdc3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add types for Marko translator-default

## 5.27.4

### Patch Changes

- [#1923](https://github.com/marko-js/marko/pull/1923) [`62afb3256`](https://github.com/marko-js/marko/commit/62afb3256a0c402e75b90f06af4e8cdc5c8112f3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove class lifecycle types to avoid the need to `override` them.

## 5.27.3

### Patch Changes

- [#1921](https://github.com/marko-js/marko/pull/1921) [`1fe71a502`](https://github.com/marko-js/marko/commit/1fe71a5020c5930c63e9c7ff226a3befca0e58a4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using `typeof window` and prefer `typeof document` checks for browser environment (improves future deno support).

- [#1921](https://github.com/marko-js/marko/pull/1921) [`f0c697d7b`](https://github.com/marko-js/marko/commit/f0c697d7b5b0afcbe524f390db2b3c5fa54d5607) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoids using a package.json remap for the browser implementation of the \_preserve internal tag (used to implement `no-update` directives). This fixes an issue where in vite the module could not be loaded properly.

## 5.27.2

### Patch Changes

- [#1920](https://github.com/marko-js/marko/pull/1920) [`7d5dab41c`](https://github.com/marko-js/marko/commit/7d5dab41c33cacbdff376570df09f65eb228a6a9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid adding `export {}` (from "@babel/plugin-transform-typescript") when outputing a template with the types stripped.

- [#1918](https://github.com/marko-js/marko/pull/1918) [`cceab7d20`](https://github.com/marko-js/marko/commit/cceab7d2061c627d5f3ea296f0acba80f97ad494) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce script parsing restrictions added by Babel.
  This was causing Babel to error when parsing partial scripts.

  ```marko
  static const x = 1;
  export { x };
  ```

  Before this change in the above code Babel would error when parsing `export { x }` saying `x` was not previously defined. This is because Marko parses these statements in isolation.

- [#1920](https://github.com/marko-js/marko/pull/1920) [`7d5dab41c`](https://github.com/marko-js/marko/commit/7d5dab41c33cacbdff376570df09f65eb228a6a9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid outputing a `declare`'d type on a `class`.

## 5.27.1

### Patch Changes

- [#1916](https://github.com/marko-js/marko/pull/1916) [`ac1d5062a`](https://github.com/marko-js/marko/commit/ac1d5062a7be8bb359ba8d378d3c7b2ec6dc14f6) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix: modify/remove some inefficient regexes

## 5.27.0

### Minor Changes

- [#1909](https://github.com/marko-js/marko/pull/1909) [`e8f1370cf`](https://github.com/marko-js/marko/commit/e8f1370cf668bb579e48fd05a60c086bed6bb466) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow repeated attribute tags without using a `marko.json` file. Attribute tag objects now also contain `Symbol.iterator` implementation to make the single case more easily forwarded to the `<for>` tag.

### Patch Changes

- [#1914](https://github.com/marko-js/marko/pull/1914) [`22228e804`](https://github.com/marko-js/marko/commit/22228e804c76d630c0fc333fa4750bb6e42c0814) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrades the included version of HTMLJS-Parser

## 5.26.0

### Minor Changes

- [#1907](https://github.com/marko-js/marko/pull/1907) [`7211a6937`](https://github.com/marko-js/marko/commit/7211a6937b2044a14f2c2194269a697c76066b54) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose `$global` as a shorthand for `out.global` within the template scope.

## 5.25.0

### Minor Changes

- [#1899](https://github.com/marko-js/marko/pull/1899) [`4fc38e800`](https://github.com/marko-js/marko/commit/4fc38e80010241da76d24a46c2cd838aa5cf309f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose the ability to intercept errors from the taglib builder.

## 5.24.0

### Minor Changes

- [#1897](https://github.com/marko-js/marko/pull/1897) [`72cdc3e5b`](https://github.com/marko-js/marko/commit/72cdc3e5b6c72a0b5d4b4738eb420571fa0cafa4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose a top level `@marko/compiler/config` entry point for loading the default compiler config.

## 5.23.6

### Patch Changes

- [#1892](https://github.com/marko-js/marko/pull/1892) [`c55ae937c`](https://github.com/marko-js/marko/commit/c55ae937c4d756482d49a6b8797669cd39ca6288) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve types for the await tag and Marko.Template.

## 5.23.5

### Patch Changes

- [#1888](https://github.com/marko-js/marko/pull/1888) [`d110b0b5f`](https://github.com/marko-js/marko/commit/d110b0b5f6607a911d15b2045d46b9aa6ecba2d2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve type definitions.

## 5.23.4

### Patch Changes

- [`23e36a04b`](https://github.com/marko-js/marko/commit/23e36a04b0c6f7d6b53307d7838f61a1e0f2ce29) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add missing type definition file to exposed types in package.json.

- [`d920e833d`](https://github.com/marko-js/marko/commit/d920e833df0b58456f28f7cb45ebd38b56c05ba7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add missing type definition for taglib.

- Updated dependencies [[`d920e833d`](https://github.com/marko-js/marko/commit/d920e833df0b58456f28f7cb45ebd38b56c05ba7)]:
  - @marko/babel-utils@5.21.4

## 5.23.3

### Patch Changes

- [#1885](https://github.com/marko-js/marko/pull/1885) [`f1efd707a`](https://github.com/marko-js/marko/commit/f1efd707aa1c2aeac092ef7fff4ef5cb959f45b6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add taglib extensions and type definitions for typescript support.

## 5.23.2

### Patch Changes

- [#1880](https://github.com/marko-js/marko/pull/1880) [`c4cce33e8`](https://github.com/marko-js/marko/commit/c4cce33e8c917af7c45ffc64d748e88364a0b91a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an issue where merging scripts (via the out.script api) was not properly inserting delimeters when scripts are added in different async writers.

## 5.23.1

### Patch Changes

- [#1875](https://github.com/marko-js/marko/pull/1875) [`b744720db`](https://github.com/marko-js/marko/commit/b744720db5483633643c5a75bd2eedc37aa9ff25) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrades "magic-string" module (used for css sourcemaps) to avoid deprecation warning.

## 5.23.0

### Minor Changes

- [#1865](https://github.com/marko-js/marko/pull/1865) [`797e90489`](https://github.com/marko-js/marko/commit/797e90489359e1e87a9756da5082c1e085555546) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Changes the "default" attributes name to be "value". This is technically a breaking change, but it primarily only impacts the tags-api-preview which will also be getting a release to support this change.

## 5.22.10

### Patch Changes

- [#1862](https://github.com/marko-js/marko/pull/1862) [`30e0ea43d`](https://github.com/marko-js/marko/commit/30e0ea43d56e0a3c59748eae32a0ab85921c1aeb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid mutating component instance in HMR mode. (Improves support in tags api preview)

## 5.22.9

### Patch Changes

- [#1860](https://github.com/marko-js/marko/pull/1860) [`e64809458`](https://github.com/marko-js/marko/commit/e648094582c6a5c10d567bb7c844b50b6541e355) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tag scanning performance.

* [#1860](https://github.com/marko-js/marko/pull/1860) [`e64809458`](https://github.com/marko-js/marko/commit/e648094582c6a5c10d567bb7c844b50b6541e355) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update htmljs-parser version.

## 5.22.8

### Patch Changes

- [#1855](https://github.com/marko-js/marko/pull/1855) [`760824659`](https://github.com/marko-js/marko/commit/76082465962b99c6b6f364104c2f135901534c0a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix browser-refresh client support when using @marko/compiler/register

## 5.22.7

### Patch Changes

- [#1853](https://github.com/marko-js/marko/pull/1853) [`76771598e`](https://github.com/marko-js/marko/commit/76771598e83f143697c9a2bca3869f3c9fcf6ab1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Enable the meta option for the compiler when @marko/compiler/register is used. This makes usage with lasso easier.

## 5.22.6

### Patch Changes

- [#1845](https://github.com/marko-js/marko/pull/1845) [`65bab8e6d`](https://github.com/marko-js/marko/commit/65bab8e6df02e6fd485a45d9a9c2200545f21479) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where Marko runtime was being incorrectly matched when swapping from dev to prod runtimes.

- Updated dependencies [[`65bab8e6d`](https://github.com/marko-js/marko/commit/65bab8e6df02e6fd485a45d9a9c2200545f21479)]:
  - @marko/babel-utils@5.21.3

## 5.22.5

### Patch Changes

- [#1843](https://github.com/marko-js/marko/pull/1843) [`963f08ce9`](https://github.com/marko-js/marko/commit/963f08ce92e56f1d210068bedd5fc033b6db71c0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser.

## 5.22.4

### Patch Changes

- [#1841](https://github.com/marko-js/marko/pull/1841) [`26cd305ea`](https://github.com/marko-js/marko/commit/26cd305ea4391fb4846c07d5ba4984cc152584e7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser.

## 5.22.3

### Patch Changes

- [#1839](https://github.com/marko-js/marko/pull/1839) [`1df553e45`](https://github.com/marko-js/marko/commit/1df553e45829c7e0d754c5fec2c7d65e74c89457) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade HTMLJS-Parser.

## 5.22.2

### Patch Changes

- [#1837](https://github.com/marko-js/marko/pull/1837) [`63161abed`](https://github.com/marko-js/marko/commit/63161abed5fa071e88d06646bf0f55f0c6852b54) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with source map position for shorthand attribute methods.

## 5.22.1

### Patch Changes

- [#1830](https://github.com/marko-js/marko/pull/1830) [`efd6da235`](https://github.com/marko-js/marko/commit/efd6da23587567ddf035c06a9ab82472ca1683bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with parsing type definitions for tag variables

## 5.22.0

### Minor Changes

- [#1826](https://github.com/marko-js/marko/pull/1826) [`e285cbbd1`](https://github.com/marko-js/marko/commit/e285cbbd1092afb1e669156777a3a9ccd46affb2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support removing typescript types.

## 5.21.7

### Patch Changes

- [#1824](https://github.com/marko-js/marko/pull/1824) [`2f6459d2c`](https://github.com/marko-js/marko/commit/2f6459d2c421ac82c4627c90f1c50cb229a99d33) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where shorthand attribute methods could not have a "return" statement.

## 5.21.6

### Patch Changes

- [#1814](https://github.com/marko-js/marko/pull/1814) [`b11f9d076`](https://github.com/marko-js/marko/commit/b11f9d076f40a0997c5c8534804ebc1b87d417cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser.

## 5.21.5

### Patch Changes

- [#1811](https://github.com/marko-js/marko/pull/1811) [`49ef9801b`](https://github.com/marko-js/marko/commit/49ef9801b506ea6b7eafcb46e759a3463b0efd3d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser to improve source location information.

## 5.21.4

### Patch Changes

- [#1806](https://github.com/marko-js/marko/pull/1806) [`04adc2d24`](https://github.com/marko-js/marko/commit/04adc2d24eb0111d6e4a8bd760d420199240cb2f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where attribute shorthand methods would have incorrect sourcemap position.

## 5.21.3

### Patch Changes

- [#1800](https://github.com/marko-js/marko/pull/1800) [`c352de67e`](https://github.com/marko-js/marko/commit/c352de67ecb19d45d9c6874a8ba048fb656bb562) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix: update deps, inline babel helper removed from latest version

## 5.21.2

### Patch Changes

- [#1797](https://github.com/marko-js/marko/pull/1797) [`5921c2297`](https://github.com/marko-js/marko/commit/5921c2297297698c4026f0a4d077c364c42e038a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Pin a newer version of htmljs-parser that fixes some parser bugs. See: https://github.com/marko-js/htmljs-parser/pull/103

## 5.21.1

### Patch Changes

- [#1792](https://github.com/marko-js/marko/pull/1792) [`c9107ea7f`](https://github.com/marko-js/marko/commit/c9107ea7f6fc69df10700114fe35b7b494414194) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix broken previous release where the "main" field for package.json files was not correctly updated when published

- Updated dependencies [[`c9107ea7f`](https://github.com/marko-js/marko/commit/c9107ea7f6fc69df10700114fe35b7b494414194)]:
  - @marko/babel-utils@5.21.1

## 5.21.0

### Minor Changes

- [#1787](https://github.com/marko-js/marko/pull/1787) [`dd9009d66`](https://github.com/marko-js/marko/commit/dd9009d665f4f660d106aa0c3364e34ca3561abc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrades the compiler to use the latest major release of `htmljs-parser` bringing in the improvements listed here:
  https://github.com/marko-js/htmljs-parser/pull/93

### Patch Changes

- Updated dependencies [[`dd9009d66`](https://github.com/marko-js/marko/commit/dd9009d665f4f660d106aa0c3364e34ca3561abc)]:
  - @marko/babel-utils@5.21.0

## [5.20.9](https://github.com/marko-js/marko/compare/v5.20.8...v5.20.9) (2022-04-27)

**Note:** Version bump only for package @marko/compiler

## [5.20.8](https://github.com/marko-js/marko/compare/v5.20.7...v5.20.8) (2022-04-26)

### Bug Fixes

- type for BabelFile.markoConfig now reflects defaulted values ([cd49696](https://github.com/marko-js/marko/commit/cd496964c13af64b626a9cc10a3b55658e7418c8))

## [5.20.7](https://github.com/marko-js/marko/compare/v5.20.6...v5.20.7) (2022-04-26)

### Bug Fixes

- set cache entry before analysis to prevent infinite recursion ([d327864](https://github.com/marko-js/marko/commit/d3278640dbc403221c070f4529f18e9a05a60370))

## [5.20.6](https://github.com/marko-js/marko/compare/v5.20.5...v5.20.6) (2022-04-25)

**Note:** Version bump only for package @marko/compiler

## [5.20.5](https://github.com/marko-js/marko/compare/v5.20.4...v5.20.5) (2022-04-15)

### Bug Fixes

- **translator-default:** string literals in dynamic tags incorrectly doing component lookup ([28aa2e8](https://github.com/marko-js/marko/commit/28aa2e84c1f7335f77c2d0ef29d30453401e7b0d))

## [5.20.4](https://github.com/marko-js/marko/compare/v5.20.3...v5.20.4) (2022-04-11)

### Bug Fixes

- autoloading translators ([5eda8f3](https://github.com/marko-js/marko/commit/5eda8f388a9d0d253f4cda5c13bd5e716cbbc18d))

## [5.20.3](https://github.com/marko-js/marko/compare/v5.20.2...v5.20.3) (2022-03-24)

**Note:** Version bump only for package @marko/compiler

## [5.20.2](https://github.com/marko-js/marko/compare/v5.20.1...v5.20.2) (2022-03-23)

**Note:** Version bump only for package @marko/compiler

# [5.20.0](https://github.com/marko-js/marko/compare/v5.19.3...v5.20.0) (2022-03-11)

**Note:** Version bump only for package @marko/compiler

## [5.19.1](https://github.com/marko-js/marko/compare/v5.19.0...v5.19.1) (2022-01-28)

**Note:** Version bump only for package @marko/compiler

# [5.19.0](https://github.com/marko-js/marko/compare/v5.18.2...v5.19.0) (2022-01-28)

### Features

- support analyze field in marko.json ([#1769](https://github.com/marko-js/marko/issues/1769)) ([981f7f3](https://github.com/marko-js/marko/commit/981f7f39f932533178c538f8fc2788ea6f93d909))

## [5.18.2](https://github.com/marko-js/marko/compare/v5.18.1...v5.18.2) (2022-01-25)

**Note:** Version bump only for package @marko/compiler

## [5.18.1](https://github.com/marko-js/marko/compare/v5.18.0...v5.18.1) (2022-01-25)

**Note:** Version bump only for package @marko/compiler

# [5.18.0](https://github.com/marko-js/marko/compare/v5.17.10...v5.18.0) (2022-01-24)

**Note:** Version bump only for package @marko/compiler

## [5.17.10](https://github.com/marko-js/marko/compare/v5.17.9...v5.17.10) (2022-01-14)

### Bug Fixes

- issue with dynamic tag names not tracking references ([9d86540](https://github.com/marko-js/marko/commit/9d86540a37b0028370206d2367c0a2fc8a724575))

## [5.17.6](https://github.com/marko-js/marko/compare/v5.17.5...v5.17.6) (2022-01-02)

**Note:** Version bump only for package @marko/compiler

## [5.17.4](https://github.com/marko-js/marko/compare/v5.17.3...v5.17.4) (2021-11-17)

### Bug Fixes

- hoisted variable scopes clean up ([32f382b](https://github.com/marko-js/marko/commit/32f382bb0d054f2cb3709d571a0b95ac267f0523))

## [5.17.3](https://github.com/marko-js/marko/compare/v5.17.2...v5.17.3) (2021-10-30)

### Bug Fixes

- upgrade babel deps & fix builder regression ([91b3c58](https://github.com/marko-js/marko/commit/91b3c5855923adb64ab30677729e2d0404245846))

## [5.16.1](https://github.com/marko-js/marko/compare/v5.16.0...v5.16.1) (2021-10-22)

### Bug Fixes

- regression with identical tag name & taglib deduping ([a8d85d7](https://github.com/marko-js/marko/commit/a8d85d7771378d0e995c988cabe4b511ab95dc3d))
- upgrade htmljs-parser ([d95a37c](https://github.com/marko-js/marko/commit/d95a37c01ae3ddb7532f3add20b7feb8268e728f))

# [5.16.0](https://github.com/marko-js/marko/compare/v5.15.12...v5.16.0) (2021-10-11)

### Features

- upgrade htmljs-parser ([a53fc71](https://github.com/marko-js/marko/commit/a53fc717c1c019e764c677af8665a5159c885dd8))

## [5.15.11](https://github.com/marko-js/marko/compare/v5.15.10...v5.15.11) (2021-09-29)

### Bug Fixes

- normalize file opts similar to babel ([86310e6](https://github.com/marko-js/marko/commit/86310e603985ed96cba523fb07e25a0852cff8e6))

## [5.15.10](https://github.com/marko-js/marko/compare/v5.15.9...v5.15.10) (2021-09-07)

**Note:** Version bump only for package @marko/compiler

## [5.15.9](https://github.com/marko-js/marko/compare/v5.15.8...v5.15.9) (2021-09-05)

### Bug Fixes

- attribute shorthand method source locations ([20e3cf4](https://github.com/marko-js/marko/commit/20e3cf42aa35392edb8582491abf1a31b6a06d8a))

## [5.15.8](https://github.com/marko-js/marko/compare/v5.15.7...v5.15.8) (2021-09-05)

### Bug Fixes

- consistent file.opts during parse & other stages ([ff07ead](https://github.com/marko-js/marko/commit/ff07eadde29ace7aaf4323d11f78c892fdc8f0ed))
- incorrect source position for attribute arguments ([0c0ff04](https://github.com/marko-js/marko/commit/0c0ff04e767342c910f5087faf4bdef2778f0f92))

## [5.15.7](https://github.com/marko-js/marko/compare/v5.15.6...v5.15.7) (2021-09-03)

**Note:** Version bump only for package @marko/compiler

## [5.15.6](https://github.com/marko-js/marko/compare/v5.15.5...v5.15.6) (2021-09-03)

### Bug Fixes

- supports babel 7.15.4 ([a301a87](https://github.com/marko-js/marko/commit/a301a870e8e719d770ccef1958e9d9c03a93d765))

## [5.15.4](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.15.3...v5.15.4) (2021-08-07)

### Bug Fixes

- improve compiler register hook types ([ecdafa0](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ecdafa047cdcbe87b941856102a00da34d8efe25))

## [5.15.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.15.2...v5.15.3) (2021-08-06)

**Note:** Version bump only for package @marko/compiler

## [5.15.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.15.1...v5.15.2) (2021-08-06)

### Bug Fixes

- issue with hoisted tag var scopes ([86162a1](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/86162a1471aeb2d6f6729ef2ed872092b549105b))

# [5.15.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.14.2...v5.15.0) (2021-07-28)

### Features

- expose @marko/compiler/register api ([5726899](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/572689909618939585e93c1a0d1ab101ff73aefd))

## [5.14.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.14.1...v5.14.2) (2021-07-28)

### Bug Fixes

- support method shorthand from updated parser ([accb1bf](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/accb1bf51ff73ccff5f3fcbd0c65172b9a7a262a))

## [5.14.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.14.0...v5.14.1) (2021-07-26)

### Bug Fixes

- **compiler:** issue with getters on taglibs not properly merging ([c728439](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c728439906bc87a9167f02aecd979e5801b1c415))

# [5.14.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.13.0...v5.14.0) (2021-07-24)

### Bug Fixes

- issue with root translator running in hydrate mode ([56495ae](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/56495aee99f1adbbdbdc08324561fbbd62ae95a1))

### Features

- lazy load load compiler hook paths, expose error loc object ([f49fc19](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f49fc1901bb1fc66ae1eb64b98ce2402d4faa8fa))

# [5.13.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.12.1...v5.13.0) (2021-07-23)

### Features

- add support for new binding shorthand syntax ([1c20064](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/1c20064bdf04c3491b40e68aa6e57113dd40bc40))

## [5.12.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.12.0...v5.12.1) (2021-07-21)

### Bug Fixes

- issue with tag var scope hoisting ([ed8de11](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ed8de119f1d81da04f2006922864be0ef8a60ab0))

# [5.12.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.11.3...v5.12.0) (2021-07-12)

**Note:** Version bump only for package @marko/compiler

## [5.11.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.11.2...v5.11.3) (2021-07-08)

**Note:** Version bump only for package @marko/compiler

## [5.11.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.11.1...v5.11.2) (2021-07-07)

### Bug Fixes

- incorrect search file types for taglib lookup ([4e6bd9a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/4e6bd9a2e9de27566b78c98301715054c421c264))

## [5.11.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.11.0...v5.11.1) (2021-07-07)

### Bug Fixes

- add missing compiler hook aliases during taglib loading ([0e008e3](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/0e008e33e5c39d99b6a0744c1ad0132adbd0bf6a))

# [5.11.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.7...v5.11.0) (2021-07-07)

### Features

- add hoisting support for tag var bindings ([956a80c](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/956a80c5c28948745b0e554971853d88ceb41871))
- support taglib translate hook, support arrays in taglib hooks ([e2b0e66](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/e2b0e66138acec5ee11ec0f582da99391a5c7396))

## [5.10.7](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.6...v5.10.7) (2021-06-23)

### Bug Fixes

- **compiler:** improve sourceMap config option type definition ([5a5092e](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/5a5092e89d77046b046db2d34a1d34715f93756e))

## [5.10.6](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.5...v5.10.6) (2021-06-10)

**Note:** Version bump only for package @marko/compiler

## [5.10.5](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.4...v5.10.5) (2021-06-08)

**Note:** Version bump only for package @marko/compiler

## [5.10.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.1...v5.10.2) (2021-05-04)

### Bug Fixes

- **compiler:** var name typo ([8aaf910](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/8aaf9105323587fae4f40dd69a2497f114a867c5))

## [5.10.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.10.0...v5.10.1) (2021-05-04)

### Bug Fixes

- **compiler:** issue with undefined added to watchFiles ([4704b62](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/4704b62a81165856a803b2155946b4d143d58287))

# [5.10.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.9.0...v5.10.0) (2021-04-30)

### Features

- add new HMR runtime ([a873762](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/a87376299952c8f9fc5c3d467c571acc0956bfb3))

# [5.9.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.8.4...v5.9.0) (2021-04-21)

### Features

- expose api to get runtime entry files for translator ([#1687](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1687)) ([fad9159](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/fad91598b28f3ab6e8e3550e42c50d062ea41ad9))

## [5.8.4](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.8.3...v5.8.4) (2021-04-19)

**Note:** Version bump only for package @marko/compiler

## [5.8.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.8.2...v5.8.3) (2021-04-18)

**Note:** Version bump only for package @marko/compiler

## [5.8.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.8.1...v5.8.2) (2021-04-18)

**Note:** Version bump only for package @marko/compiler

## [5.8.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.8.0...v5.8.1) (2021-04-16)

### Bug Fixes

- **compiler:** add missing config type definition ([7437e88](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/7437e888b7cbd3c7f8ed5ae164d959d8c0d7eb04))

# [5.8.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.7.0...v5.8.0) (2021-04-16)

### Features

- add new hydrateIncludeImports option ([#1686](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1686)) ([db84f91](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/db84f913b47e4372c84c09a34ca8529b646b7869))

# [5.7.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.6.2...v5.7.0) (2021-04-07)

### Features

- **compiler:** use default translator for buildLookup api ([#1682](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1682)) ([0899847](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/0899847ea80dc65d6d8b80114f7caaf77cadccf5))

## [5.6.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.6.1...v5.6.2) (2021-03-30)

**Note:** Version bump only for package @marko/compiler

## [5.6.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.6.0...v5.6.1) (2021-03-27)

**Note:** Version bump only for package @marko/compiler

# [5.6.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.5.4...v5.6.0) (2021-03-27)

**Note:** Version bump only for package @marko/compiler

## [5.5.4](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.5.3...v5.5.4) (2021-03-22)

**Note:** Version bump only for package @marko/compiler

## [5.5.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.5.2...v5.5.3) (2021-03-22)

**Note:** Version bump only for package @marko/compiler

## [5.5.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.5.1...v5.5.2) (2021-03-19)

### Bug Fixes

- cast result of readFile to string ([#1679](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1679)) ([501a7fb](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/501a7fbfbe9e12869fd685f1e5c8ee4417da816d))

## [5.5.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.5.0...v5.5.1) (2021-03-18)

### Bug Fixes

- **compiler:** type definitions had incorrect path ([f7d4eb9](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f7d4eb981e80f87394ab64976e5f31156f80a408))

# [5.5.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.4.2...v5.5.0) (2021-03-18)

### Bug Fixes

- **compiler:** use provided FS for taglib building ([#1674](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1674)) ([edb570e](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/edb570eda4b3d544795536bf81613f6c97c9859a))
- correct Marko debug mode for ci tests ([031ca0d](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/031ca0d93fa77a3405b95467e7a98f2c5a8120de))

### Features

- add hydrate option ([#1673](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1673)) ([a4e7013](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/a4e701355efcd93971eb46988f5e990f4517796f))

## [5.4.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.4.1...v5.4.2) (2021-03-10)

**Note:** Version bump only for package @marko/compiler

## [5.4.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.4.0...v5.4.1) (2021-03-10)

**Note:** Version bump only for package @marko/compiler

# [5.4.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.3.0...v5.4.0) (2021-03-10)

**Note:** Version bump only for package @marko/compiler

## [5.2.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.2.1...v5.2.2) (2021-03-01)

### Bug Fixes

- add some additional missing deps from marko to @marko/compiler ([65ac580](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/65ac580e57cb42ab94adc447c9b59744a69c8b64))

## [5.2.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.2.0...v5.2.1) (2021-03-01)

### Bug Fixes

- **compiler:** add missing dependency after moving taglib code ([ae843f1](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ae843f1b802fcbc1c7347247247a3c8551f6cfd2))

# [5.2.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.21...v5.2.0) (2021-03-01)

### Features

- move taglib apis into compiler source code ([f7cbb1b](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f7cbb1b5719ce767b7970ca7264a081010e8e65a))

## [5.1.21](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.20...v5.1.21) (2021-03-01)

**Note:** Version bump only for package @marko/compiler

## [5.1.20](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.19...v5.1.20) (2021-02-26)

**Note:** Version bump only for package @marko/compiler

## [5.1.19](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.18...v5.1.19) (2021-02-26)

### Bug Fixes

- **marko:** bring back hot-reload when node-require hook used ([8d856a0](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/8d856a0250a1f2522f06a91a11c2d73c6a05e7b2))
- move @marko/babel-types into compiler ([5369a63](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/5369a63e0ce66c422981893525ff6c9bcbd461dd))
- **compiler:** issue with path.state missing ([22ab5b2](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/22ab5b282ad5b8eedf2705956a45d21cc1d55717))

## [5.1.18](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.17...v5.1.18) (2021-02-21)

**Note:** Version bump only for package @marko/compiler

## [5.1.17](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.16...v5.1.17) (2021-02-18)

**Note:** Version bump only for package @marko/compiler

## [5.1.16](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.15...v5.1.16) (2021-02-17)

**Note:** Version bump only for package @marko/compiler

## [5.1.15](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.14...v5.1.15) (2021-02-13)

**Note:** Version bump only for package @marko/compiler

## [5.1.14](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.13...v5.1.14) (2021-02-12)

**Note:** Version bump only for package @marko/compiler

## [5.1.13](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.12...v5.1.13) (2021-02-12)

**Note:** Version bump only for package @marko/compiler

## [5.1.12](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.11...v5.1.12) (2021-02-12)

**Note:** Version bump only for package @marko/compiler

## [5.1.11](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.10...v5.1.11) (2021-02-11)

**Note:** Version bump only for package @marko/compiler

## [5.1.10](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.9...v5.1.10) (2021-02-05)

**Note:** Version bump only for package @marko/compiler

## [5.1.9](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.8...v5.1.9) (2021-02-03)

**Note:** Version bump only for package @marko/compiler

## [5.1.8](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.7...v5.1.8) (2021-02-02)

**Note:** Version bump only for package @marko/compiler

## [5.1.7](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.6...v5.1.7) (2021-02-01)

**Note:** Version bump only for package @marko/compiler

## [5.1.6](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.5...v5.1.6) (2021-01-29)

### Bug Fixes

- **compiler:** improve type definitions ([291690e](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/291690edb061afd0f98a8eb514db6b8f429fe5a0))

## [5.1.5](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.4...v5.1.5) (2021-01-28)

### Bug Fixes

- issue with bundled compiler not respecting NODE_ENV ([c7be2a7](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c7be2a7052366bff706eb2622a6b059866294b5b))

## [5.1.4](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.3...v5.1.4) (2021-01-27)

**Note:** Version bump only for package @marko/compiler

## [5.1.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.2...v5.1.3) (2021-01-27)

**Note:** Version bump only for package @marko/compiler

## [5.1.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.1...v5.1.2) (2021-01-26)

**Note:** Version bump only for package @marko/compiler

## [5.1.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.1.0...v5.1.1) (2021-01-26)

**Note:** Version bump only for package @marko/compiler

# [5.1.0](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.82...v5.1.0) (2021-01-26)

### Features

- no longer publish as 'next' dist-tag ([8113e25](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/8113e250d823000810d0fa13d76efc4cc69f4ad1))

# [5.0.0-next.82](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.81...v5.0.0-next.82) (2021-01-21)

### Bug Fixes

- issue with path.hub being missing when traversing ([7aef97c](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/7aef97ca48ec26be19a1e5527156cc1c9a13b674))

# [5.0.0-next.81](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.80...v5.0.0-next.81) (2021-01-20)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.80](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.79...v5.0.0-next.80) (2021-01-19)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.79](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.78...v5.0.0-next.79) (2021-01-19)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.78](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.77...v5.0.0-next.78) (2021-01-19)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.77](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.76...v5.0.0-next.77) (2021-01-19)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.76](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.75...v5.0.0-next.76) (2021-01-15)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.75](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.74...v5.0.0-next.75) (2021-01-14)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.74](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.73...v5.0.0-next.74) (2021-01-14)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.73](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.72...v5.0.0-next.73) (2021-01-14)

### Bug Fixes

- use same debug check for compiler and runtime ([#1647](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1647)) ([0c8632f](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/0c8632fe92d06b27d0741fa2d5a2b599f0890693))

# [5.0.0-next.72](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.71...v5.0.0-next.72) (2021-01-13)

### Features

- **compiler:** support string as translator option ([0c6e968](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/0c6e968b4eadd9c792c8495cd218791b04206ec5))

# [5.0.0-next.71](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.70...v5.0.0-next.71) (2021-01-12)

### Features

- move tag param ast to MarkoTagBody ([02c1e29](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/02c1e29426b7995d869ab8a9fd1f8dd6dccaeca5))

# [5.0.0-next.70](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.69...v5.0.0-next.70) (2020-12-16)

### Features

- add cached analyze stage ([bb6a050](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/bb6a050bbb82d5a4fcfc5e1ca6835d36a67809fa))

# [5.0.0-next.69](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.68...v5.0.0-next.69) (2020-12-14)

### Features

- **compiler:** provide state object during compiler hooks ([24cefa4](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/24cefa4c068a8b272aa998391a695d2efd5d9786))

# [5.0.0-next.68](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.67...v5.0.0-next.68) (2020-12-11)

### Features

- **babel-utils:** expose import and id utils ([#1636](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1636)) ([644e4d8](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/644e4d8756c2260a1e2d28374a31a67552414179))

# [5.0.0-next.67](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.66...v5.0.0-next.67) (2020-12-09)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.66](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.65...v5.0.0-next.66) (2020-12-08)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.65](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.64...v5.0.0-next.65) (2020-12-02)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.64](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.63...v5.0.0-next.64) (2020-12-02)

### Bug Fixes

- **babel-types:** support scope analysis for tag variables ([c527474](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c5274740b5fde01b85b8b46381fadf2fc75245f2))

# [5.0.0-next.63](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.62...v5.0.0-next.63) (2020-12-01)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.62](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.61...v5.0.0-next.62) (2020-12-01)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.61](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.60...v5.0.0-next.61) (2020-12-01)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.60](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.59...v5.0.0-next.60) (2020-11-22)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.59](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.58...v5.0.0-next.59) (2020-11-21)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.58](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.57...v5.0.0-next.58) (2020-11-20)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.57](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.56...v5.0.0-next.57) (2020-11-20)

### Bug Fixes

- **translator-default:** ensure accruate component id metadata ([c4b0360](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c4b036058ea57f31e151e0dae965858839d1795c))

### Features

- add default attribute support ([#1631](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1631)) ([46ceab3](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/46ceab34a5c1815933b8b2a9f3533716ae0fedcf))
- add parser support for tag variables ([#1630](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1630)) ([43c4433](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/43c4433cb026f7eace199203e15d1050a53dc35d))

# [5.0.0-next.56](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.55...v5.0.0-next.56) (2020-11-20)

### Bug Fixes

- **compiler:** no longer error when compiling from root dir ([fe84fb3](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/fe84fb345affb4a48e10d51df18bcf1114e12d3f))

# [5.0.0-next.55](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.54...v5.0.0-next.55) (2020-11-19)

### Bug Fixes

- babel-utils doesnt depend on compiler ([c429ffb](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c429ffb0aa4e79210b881d089a3db19d272a750d))

# [5.0.0-next.54](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.53...v5.0.0-next.54) (2020-11-17)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.53](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.52...v5.0.0-next.53) (2020-11-17)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.52](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.51...v5.0.0-next.52) (2020-11-12)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.51](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.50...v5.0.0-next.51) (2020-11-11)

### Features

- cached compilations, nested tag analysis ([74d5f10](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/74d5f104b8f35178c399ab5c3514c33f8b63cdf0))

# [5.0.0-next.50](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.49...v5.0.0-next.50) (2020-10-12)

### Bug Fixes

- no longer use fragments for preserved native els ([22e9322](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/22e9322a7e72b50812ab223f70bf9e68aee2208d))

# [5.0.0-next.49](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.48...v5.0.0-next.49) (2020-09-28)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.48](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.47...v5.0.0-next.48) (2020-09-18)

### Bug Fixes

- **compiler:** improve hash template id performance and consistency ([d111748](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/d11174853f02b4edf25cb4b1b3cf0b687ca2bf4e))

# [5.0.0-next.47](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.46...v5.0.0-next.47) (2020-09-18)

### Bug Fixes

- **compiler:** normalize windows paths when creating relative requires ([daf2b1a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/daf2b1af37d1c14175b69b52373d7d36ad115c59))

# [5.0.0-next.46](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.45...v5.0.0-next.46) (2020-09-17)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.45](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.44...v5.0.0-next.45) (2020-08-26)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.44](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.43...v5.0.0-next.44) (2020-08-26)

### Bug Fixes

- typo with aria-describedby autocomplete ([f499634](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f499634679eb97003e45e1a9923590abc9190f06))

# [5.0.0-next.43](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.42...v5.0.0-next.43) (2020-08-20)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.42](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.41...v5.0.0-next.42) (2020-08-18)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.41](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.40...v5.0.0-next.41) (2020-08-18)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.40](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.39...v5.0.0-next.40) (2020-08-12)

### Bug Fixes

- component type use relative path in dev mode ([7b7a4f9](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/7b7a4f9637648c7ded113fd132ce3ce5f2785e0a))

# [5.0.0-next.39](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.38...v5.0.0-next.39) (2020-08-10)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.38](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.37...v5.0.0-next.38) (2020-08-10)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.37](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.36...v5.0.0-next.37) (2020-08-05)

### Features

- only enable optimization stage for production mode ([ee16e96](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ee16e96580b67e0cacb87a78001be940dc0324df))

# [5.0.0-next.36](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.35...v5.0.0-next.36) (2020-08-05)

### Features

- expose watch file meta data ([#1591](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1591)) ([f14e46a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f14e46a1f3ddd01f659a0f86678773fb12a7f1a5))

# [5.0.0-next.35](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.34...v5.0.0-next.35) (2020-08-04)

### Features

- add custom fileSystem config option ([#1590](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1590)) ([212dda9](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/212dda9c004af1958feacf5c9be9ac381feb2708))

# [5.0.0-next.34](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.33...v5.0.0-next.34) (2020-08-04)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.33](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.32...v5.0.0-next.33) (2020-08-03)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.32](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.31...v5.0.0-next.32) (2020-07-31)

### Bug Fixes

- **compiler:** regression with sourcemaps ([bb818c8](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/bb818c8423e1d1cc4528c951b08ddab1579f25a9))

# [5.0.0-next.31](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.30...v5.0.0-next.31) (2020-07-31)

### Features

- improve index position to line, column perf ([680dad6](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/680dad65dafdb4300d3f86ea2be6bb322ecd7de9))

# [5.0.0-next.30](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.29...v5.0.0-next.30) (2020-07-29)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.29](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.28...v5.0.0-next.29) (2020-07-29)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.28](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.27...v5.0.0-next.28) (2020-07-27)

### Bug Fixes

- **compiler:** false positive for concise mode dynamic tag error ([94c41ca](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/94c41ca8f18dfcc50e1ecb23bdc25b3231e7b790))

# [5.0.0-next.27](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.26...v5.0.0-next.27) (2020-07-24)

### Bug Fixes

- **compiler:** make taglib entry more bundler friendly ([1e89380](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/1e8938085a815b5d9485c3a38b7b643770566282))

# [5.0.0-next.26](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.25...v5.0.0-next.26) (2020-07-24)

### Bug Fixes

- load correct taglib utils based on env ([#1585](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1585)) ([af2bc2a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/af2bc2a11c45cab380e9698af2d1329b4d4eb8d6))

# [5.0.0-next.25](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.24...v5.0.0-next.25) (2020-07-23)

### Bug Fixes

- remove unecessary allExtensions api ([9a2c439](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/9a2c439b740fd3431e2d07f3112a8dfe8c734d74))

# [5.0.0-next.24](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.23...v5.0.0-next.24) (2020-07-22)

### Features

- **compiler:** expose register taglib api ([#1583](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1583)) ([c45c082](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/c45c082b8f4b4a3548271b4526231e22b6d24222))

# [5.0.0-next.23](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.22...v5.0.0-next.23) (2020-07-14)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.22](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.21...v5.0.0-next.22) (2020-07-10)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.21](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.20...v5.0.0-next.21) (2020-07-07)

### Features

- switch to storing marko meta on babels metadata ([ee6ad38](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ee6ad38d9f31fe1d1314350ddd011a39c6c2ab9a))

# [5.0.0-next.20](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.19...v5.0.0-next.20) (2020-07-07)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.19](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.18...v5.0.0-next.19) (2020-07-06)

### Bug Fixes

- support manually registered taglibs ([9dc4d07](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/9dc4d07d1bfe4bb1c898e16a28289f021917c75f))

# [5.0.0-next.18](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.17...v5.0.0-next.18) (2020-05-27)

### Bug Fixes

- **compiler:** modules override warning when compiled with webpack ([af28bac](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/af28bac6f60b268c88ebe28ab7d74807487cf3b1))

# [5.0.0-next.17](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.16...v5.0.0-next.17) (2020-05-27)

### Bug Fixes

- additional taglib cleanup for website support ([f462d8a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/f462d8ad95c1d438561f028a7d2a79accccbe739))

# [5.0.0-next.16](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.15...v5.0.0-next.16) (2020-05-27)

### Features

- website compatibility fixes ([4390fd1](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/4390fd1654d7b2753d2af899917ced7b3a395bc2))

# [5.0.0-next.15](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.14...v5.0.0-next.15) (2020-05-26)

### Features

- **compiler:** require passing custom translator directly ([b9d4c46](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/b9d4c46ff3b6d3685c01f7b82e591f3f90d4c02b))

# [5.0.0-next.14](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.13...v5.0.0-next.14) (2020-05-26)

### Bug Fixes

- improve browser support for website ([#1574](https://github.com/marko-js/marko/tree/master/packages/compiler/issues/1574)) ([9df798a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/9df798af5e71b71881995b6e06a9fb1b30b6fac2))

# [5.0.0-next.13](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.12...v5.0.0-next.13) (2020-05-20)

### Bug Fixes

- **compiler:** ensure marko babel plugin not overwritten ([ac9a4c5](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/ac9a4c58bdedd1cd3ce762e1b5ce744d77719e3c))
- **compiler:** regression causing marko plugin to not load ([a08b55a](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/a08b55ac8d34f3031834dc76a7936ebb8964d01d))

# [5.0.0-next.12](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.11...v5.0.0-next.12) (2020-05-19)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.11](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.10...v5.0.0-next.11) (2020-04-27)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.10](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.9...v5.0.0-next.10) (2020-04-23)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.9](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.8...v5.0.0-next.9) (2020-04-16)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.8](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.7...v5.0.0-next.8) (2020-03-17)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.7](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.6...v5.0.0-next.7) (2020-03-17)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.6](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.5...v5.0.0-next.6) (2020-03-16)

### Bug Fixes

- make Marko a peerDependency ([2eac257](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/2eac2572bec0986b2ac3903b1d43bef11d0bd437))

# [5.0.0-next.5](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.4...v5.0.0-next.5) (2020-02-26)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.4](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.3...v5.0.0-next.4) (2020-02-25)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.3](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.2...v5.0.0-next.3) (2020-02-25)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.2](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v5.0.0-next.1...v5.0.0-next.2) (2020-02-25)

**Note:** Version bump only for package @marko/compiler

# [5.0.0-next.1](https://github.com/marko-js/marko/tree/master/packages/compiler/compare/v4.18.48...v5.0.0-next.1) (2020-02-25)

### Features

- import compiler from marko-js/x ([02670c8](https://github.com/marko-js/marko/tree/master/packages/compiler/commit/02670c86931396c52a5a03a7ae4fcef873297f60))
