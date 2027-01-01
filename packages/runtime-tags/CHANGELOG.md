# @marko/runtime-tags

## 6.7.0

### Minor Changes

- [#4881](https://github.com/marko-js/marko/pull/4881) [`efe45fb`](https://github.com/marko-js/marko/commit/efe45fb97e15af046f48bb4e30e48ac0a1deca0e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the experimental `patches` compiler option for persisted pages. Enable it in Marko Run to update the current page as the server streams a navigation or form response. Components that stay on the page keep their state, focus and event handlers. A submitted form resets when its content arrives. Uncontrolled fields take the new defaults and controlled fields follow their bound values.
  
  Use Marko Run with Tags API templates to try this feature. Patch builds reject Class API templates and legacy taglib renderers. The integration entry points `@marko/runtime-tags/dom/patch` and `@marko/runtime-tags/html/patch` may change in any release during the experiment.
  
  Rebuild the server and client together, even with patches disabled. The compiler now percent-encodes `=` and `!` in template IDs because they delimit entries in the patch protocol. This affects paths containing either character and the optimized IDs derived from them.

### Patch Changes

- Updated dependencies [[`efe45fb`](https://github.com/marko-js/marko/commit/efe45fb97e15af046f48bb4e30e48ac0a1deca0e)]:
  - @marko/compiler@5.49.0

## 6.6.2

### Patch Changes

- [#4871](https://github.com/marko-js/marko/pull/4871) [`b41725a`](https://github.com/marko-js/marko/commit/b41725ad75e6bdc11ad634bf3356459cbe2e7a57) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a template on the server when a rest variable, including one inside a nested pattern, is only destructured or aliased.

- [#4873](https://github.com/marko-js/marko/pull/4873) [`10a4fbb`](https://github.com/marko-js/marko/commit/10a4fbb11117386c9008a9ce7ddca2a33d97d19c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compute a value outside a callback that reads it, so it runs once per update in the browser and keeps reading the names it was written with.

- [#4871](https://github.com/marko-js/marko/pull/4871) [`b41725a`](https://github.com/marko-js/marko/commit/b41725ad75e6bdc11ad634bf3356459cbe2e7a57) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Destructuring an array's rest with an object pattern, such as `{ length, ...rest }`, reads the remaining items.

- [#4870](https://github.com/marko-js/marko/pull/4870) [`65c1bc0`](https://github.com/marko-js/marko/commit/65c1bc0620597827e12cfaa7bee28ba58dd727dd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile a template that gives content to an attribute tag which a `<define>` names but never reads.

- [#4870](https://github.com/marko-js/marko/pull/4870) [`65c1bc0`](https://github.com/marko-js/marko/commit/65c1bc0620597827e12cfaa7bee28ba58dd727dd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile a template that reads an attribute from a rest that leaves it out, such as `<tile ...rest/>` after `<const/{ name, ...rest }=input/>` where the tile reads `name`, and keep that attribute `undefined` in the browser.
- Updated dependencies [[`c4b1b79`](https://github.com/marko-js/marko/commit/c4b1b79e4071a46e141166ad0c8d7ce331cbab3a), [`91fd9c5`](https://github.com/marko-js/marko/commit/91fd9c51c3b8ad3b171dcb413d79c54daae66fa5)]:
  - @marko/compiler@5.47.1

## 6.6.1

### Patch Changes

- [#4868](https://github.com/marko-js/marko/pull/4868) [`8b71072`](https://github.com/marko-js/marko/commit/8b71072fec70d9c01338817e60d6de5ece2f66f3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Show the right value when a nested loop, branch or callback reuses the name of a variable around it.

- [#4866](https://github.com/marko-js/marko/pull/4866) [`8aa5b41`](https://github.com/marko-js/marko/commit/8aa5b41960950babdc94868ecc437f29289ffeb9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a value's text when a second name for it is also used, such as `<const/draft=title/>` in a `<textarea>`.

- [#4861](https://github.com/marko-js/marko/pull/4861) [`ccfefb6`](https://github.com/marko-js/marko/commit/ccfefb6cf13b485e5b5bf1093d5ebed2be058f7a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Vue's `@click` shorthand now suggests `onClick`. Vue's `:title` shorthand, which compiled to a `value:title` attribute, is now an error suggesting `title`.

- [#4853](https://github.com/marko-js/marko/pull/4853) [`6e79a64`](https://github.com/marko-js/marko/commit/6e79a64814d7338169ffc664d79322325c48c239) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Shorten the cheat sheet so agents read it whole.

- [#4864](https://github.com/marko-js/marko/pull/4864) [`dc2f3f2`](https://github.com/marko-js/marko/commit/dc2f3f25072cbba63705f44fb361f8d36518b740) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Wait for a child’s return before updating an expression that also reads its input.

- [#4867](https://github.com/marko-js/marko/pull/4867) [`4fca870`](https://github.com/marko-js/marko/commit/4fca870572fccad064e1d4dadc4b86e93dd5d393) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep content passed to a `<define>` so it renders and updates in the browser when the `<define>` uses it with outer values.

- [#4867](https://github.com/marko-js/marko/pull/4867) [`4fca870`](https://github.com/marko-js/marko/commit/4fca870572fccad064e1d4dadc4b86e93dd5d393) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a child tag's return value available when its parent updates in the browser after server rendering.

- [#4868](https://github.com/marko-js/marko/pull/4868) [`8b71072`](https://github.com/marko-js/marko/commit/8b71072fec70d9c01338817e60d6de5ece2f66f3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a development build working when a handler calls a function that a later tag destructures from an object.

- [#4868](https://github.com/marko-js/marko/pull/4868) [`8b71072`](https://github.com/marko-js/marko/commit/8b71072fec70d9c01338817e60d6de5ece2f66f3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a template on the server when a pattern with a rest destructures an outer value inside `<else>`, `<else if>` or `<define>` content that the browser can show or hide.
- Updated dependencies [[`1f5f75f`](https://github.com/marko-js/marko/commit/1f5f75f7e09a8fade10505d1f8631d9df40562e7)]:
  - @marko/compiler@5.47.0

## 6.6.0

### Minor Changes

- [#4848](https://github.com/marko-js/marko/pull/4848) [`b5f4fa7`](https://github.com/marko-js/marko/commit/b5f4fa71f45c333b6626e407d4e079a990812d98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Load translator visitors on demand so editors can discover tags without loading the compilation pipeline. Upgrade the compiler and runtime together. The compiler now loads visitors through the translator's `load` function.
  
  Templates record dependencies on adjacent styles and component files. Class client entries include assets from server-only descendants and register split components inline. Explicit tag imports select the same template as a tag with both a template and a renderer. Each compile returns the lazy modules and function registrations its output imports, with paths relative to their declaring templates.
  
  Each output that imports an inline style passes its CSS and source map to that compile’s `resolveVirtualDependency` hook, even when an earlier output analyzed the template.

### Patch Changes

- [#4862](https://github.com/marko-js/marko/pull/4862) [`9cf97fe`](https://github.com/marko-js/marko/commit/9cf97fefd5345db138255fbcbf5d9e3077dafb56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Hydrate a Class component rendered in the content of a static Tags child when nothing else on the page resumes. Its inline script threw `M is not defined` before registering the component.

- [#4856](https://github.com/marko-js/marko/pull/4856) [`e2cae26`](https://github.com/marko-js/marko/commit/e2cae2608016ba81f2f88db1411d0d2def5480ee) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Name the Marko 6 replacement in the error for a Marko 5 tag that no longer exists, such as `<include>`, `<macro>` or `<while>`.

- [#4859](https://github.com/marko-js/marko/pull/4859) [`5cd05b0`](https://github.com/marko-js/marko/commit/5cd05b0dfa389b6230adec40db34adb729830b71) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Name the Marko 6 replacement in the error for a Marko 5 scriptlet (`$ const x = …`): a `<const>` tag, or a `static` statement for module level code.

- [#4858](https://github.com/marko-js/marko/pull/4858) [`4ab7593`](https://github.com/marko-js/marko/commit/4ab75939f6f0e6af8cb9eae22b53df3b8a6247f0) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Name the Marko 6 replacement in the error for Marko 5 event handler arguments, such as `on-click("save")`.

- [#4857](https://github.com/marko-js/marko/pull/4857) [`dd833b5`](https://github.com/marko-js/marko/commit/dd833b50c13309097e16ed45a3a078a284c51f56) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Name the Marko 6 replacement in the error for Marko 5 `<for>` arguments, such as `<for(key in object)>`.

- [#4862](https://github.com/marko-js/marko/pull/4862) [`9cf97fe`](https://github.com/marko-js/marko/commit/9cf97fefd5345db138255fbcbf5d9e3077dafb56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Load the compat runtime and handler modules in a page's browser entry only when something on the page hydrates. A static Class page that passes content or attributes to a static Tags child no longer loads either runtime. Skip the inline resume script for a handler the child provably ignores.
  
  Keep interactive Tags descendants reachable through static Class wrappers, including cycles and intermediate Tags templates.
- Updated dependencies [[`b5f4fa7`](https://github.com/marko-js/marko/commit/b5f4fa71f45c333b6626e407d4e079a990812d98), [`b5f4fa7`](https://github.com/marko-js/marko/commit/b5f4fa71f45c333b6626e407d4e079a990812d98), [`9cf97fe`](https://github.com/marko-js/marko/commit/9cf97fefd5345db138255fbcbf5d9e3077dafb56)]:
  - @marko/compiler@5.46.0

## 6.5.8

### Patch Changes

- [#4855](https://github.com/marko-js/marko/pull/4855) [`71a7b95`](https://github.com/marko-js/marko/commit/71a7b95ec6d15bb35d81b942b5a1d931f7915e28) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip resuming tag variables for assignments in discarded code.

- [#4849](https://github.com/marko-js/marko/pull/4849) [`a6b0ecf`](https://github.com/marko-js/marko/commit/a6b0ecf746a27f767010edc4d1195ace14f74ef7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep an uncontrolled radio group's checked radio when its default moves to another radio already in the group; before, the group could end with no radio checked, so its form sent no value. A radio created with a checked default now takes its group in Firefox as it does in Chromium, which also fixes a bound group ending with no radio checked.

- [#4842](https://github.com/marko-js/marko/pull/4842) [`0ff3139`](https://github.com/marko-js/marko/commit/0ff313957b15332d9f5710d1ea0db7cdfe0b0718) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose the Marko AST builders and types from `@marko/compiler/types` and use that entry in both translators.

- [#4840](https://github.com/marko-js/marko/pull/4840) [`6cd5e96`](https://github.com/marko-js/marko/commit/6cd5e96f07b91fe9bfbdf367b8061f873cb3ddc3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Prevent an edit to a string from changing the initial value of an unrelated field that resumes later.

- [#4850](https://github.com/marko-js/marko/pull/4850) [`d071c32`](https://github.com/marko-js/marko/commit/d071c324f3836508cac7523d73b56c9cc671cad2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let Rolldown 1.5 drop embed support from client bundles when a page has no embeds. Update the compiler’s bundled Babel 7 packages and the dependencies `magic-string`, `csstype` and `minimatch`.

- [#4837](https://github.com/marko-js/marko/pull/4837) [`a2b9f1d`](https://github.com/marko-js/marko/commit/a2b9f1dfa7cd62e0dd3d5fdba65632f8f81f4c0a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Release completed SSR resume callbacks so removed branches and their DOM nodes can be collected. Keep streamed content interactive when a lazy import finishes last or a pending branch is removed. The compiler and development builds now report runtime and render IDs that conflict with Object.prototype properties.
  
  When an embed loads first, the page waits for its own entry so nested lazy content becomes interactive. Class pages and hydrate builds without `linkAssets` now use page initialization and keep their scopes when content is detached.

- [#4854](https://github.com/marko-js/marko/pull/4854) [`7f39c96`](https://github.com/marko-js/marko/commit/7f39c96f0c8987ec43fdb47dc37f6eb4be40289b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix assignments to tag variables from nested sections.

- [#4836](https://github.com/marko-js/marko/pull/4836) [`ccb2f88`](https://github.com/marko-js/marko/commit/ccb2f880ab2a225546c94951eb6c9f1ab746231b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reset controlled fields even when an input is named `elements` or `length`.

- [#4834](https://github.com/marko-js/marko/pull/4834) [`1f27a09`](https://github.com/marko-js/marko/commit/1f27a0929965b5227e61eac6f011394129666d2e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip creating and sending empty subscriber sets when the only branch that reads a value is absent.

- [#4839](https://github.com/marko-js/marko/pull/4839) [`5e1c189`](https://github.com/marko-js/marko/commit/5e1c1890f8c3dd078d8c5d64917e98fe28f5fd08) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Release the last DOM node visited by a client template walk so removed views can be garbage collected before the next render.

- [#4852](https://github.com/marko-js/marko/pull/4852) [`f8a081e`](https://github.com/marko-js/marko/commit/f8a081ece706dd26e556c8944917312c7e429dea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Removed the `getTemplateId` compiler option. Remove the callback from compiler configuration and use `meta.id` from the compile result. For compact IDs, pass the same ordered `optimizeKnownTemplates` list to both optimized builds.
  
  The Tags translator now numbers registrations during analysis so independent HTML and browser builds agree. The `getTemplateId(config, request, index?)` helper in `@marko/compiler/babel-utils` now accepts an optional numeric index. Replace a boolean first argument with `{ optimize }` and string registration keys with zero-based indexes assigned by the translator per template. Upgrade the compiler and Tags translator together and rebuild both outputs.
  
  An empty `<@catch/>` now handles client errors after resume even when the browser bundle omits the original try body.

- [#4845](https://github.com/marko-js/marko/pull/4845) [`bb08938`](https://github.com/marko-js/marko/commit/bb089384a08cead90fff838edb4e5e8e2bf00d75) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Preserve optional chaining in client updates that call a method, invoke a handler or read a computed property.
- Updated dependencies [[`8d736d7`](https://github.com/marko-js/marko/commit/8d736d7b3e8062b63892105f6271a6cbd1b5184a), [`0ff3139`](https://github.com/marko-js/marko/commit/0ff313957b15332d9f5710d1ea0db7cdfe0b0718), [`d071c32`](https://github.com/marko-js/marko/commit/d071c324f3836508cac7523d73b56c9cc671cad2), [`f8a081e`](https://github.com/marko-js/marko/commit/f8a081ece706dd26e556c8944917312c7e429dea)]:
  - @marko/compiler@5.45.0

## 6.5.7

### Patch Changes

- [#4821](https://github.com/marko-js/marko/pull/4821) [`048e719`](https://github.com/marko-js/marko/commit/048e719297188a80e4a6988dea2d00a19d484fb8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop inline SSR walker at document.currentScript instead of walking past it and rewinding

- [#4820](https://github.com/marko-js/marko/pull/4820) [`8c2303d`](https://github.com/marko-js/marko/commit/8c2303d580e27207464d2af615abd822be35b8db) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Make a camelCased key in a native tag's `style=` object (`{ backgroundColor: c }`) a compile error suggesting the CSS property name (`"background-color"`), since keys are written as-is and render invalid CSS.

- [#4828](https://github.com/marko-js/marko/pull/4828) [`61895f2`](https://github.com/marko-js/marko/commit/61895f296a9145fc70a90ef0c4594083ff71d3e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Dismiss a streaming placeholder when a client promise rejects inside a nested `<try>`, and keep the resumed body interactive after an uncaught rejection.

- [#4832](https://github.com/marko-js/marko/pull/4832) [`b05169f`](https://github.com/marko-js/marko/commit/b05169f7b12cb523f76f436d06513f44c304aef0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Omit values from the initial HTML when only a skipped branch uses them and the client cannot open it.

- [#4819](https://github.com/marko-js/marko/pull/4819) [`477a020`](https://github.com/marko-js/marko/commit/477a020f8c63972d29abf065392a8919e01993b1) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Report a compile error when a Tags API template reads `renderBody`, the Marko 5 name for body content, instead of `content`.

- [#4816](https://github.com/marko-js/marko/pull/4816) [`f417960`](https://github.com/marko-js/marko/commit/f417960bd0683e08aa6deb8c926aa0c3522041d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop registering a function a template only calls for its result, and serializing what it reads for that function alone.
  A tag variable read before its declaration only from inside its own content no longer makes the `<if>` or `<for>` holding it write its branch scopes on every server render.

- [#4833](https://github.com/marko-js/marko/pull/4833) [`f8b9b0a`](https://github.com/marko-js/marko/commit/f8b9b0a5339150fc8ec7ddeec90b636681f06b24) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip unnecessary class and attribute updates in keyed loops when the selection starts empty.

- [#4830](https://github.com/marko-js/marko/pull/4830) [`9cb9c1b`](https://github.com/marko-js/marko/commit/9cb9c1bec130e3b732f204bc2b4e4d2fdc856f3a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reuse the delegated event key when attaching handlers to elements.

- [#4829](https://github.com/marko-js/marko/pull/4829) [`f19bb45`](https://github.com/marko-js/marko/commit/f19bb4568e3fae80615fed1f0552350761d0f048) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink the client runtime by skipping redundant writes when ordering pending renders.

## 6.5.6

### Patch Changes

- [#4799](https://github.com/marko-js/marko/pull/4799) [`e05b49b`](https://github.com/marko-js/marko/commit/e05b49bf2e5b79e84575f6ca9b63c7eeb306a3dd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The modules a lazily loaded tag from another package loads through are placed beside its template, as a registered export's are, rather than named by the package, where no such file resolves.

- [#4813](https://github.com/marko-js/marko/pull/4813) [`cdbaf8c`](https://github.com/marko-js/marko/commit/cdbaf8cecfc82992a30b485066dbc49b11fd09bd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink server code where a section's resume markers or its scope write already test a guard: the server no longer writes a `_resume_branch` call that could never run, nor tests a scope value's or closure subscription's guard again inside a scope write that tests it.

- [#4812](https://github.com/marko-js/marko/pull/4812) [`6eeeb97`](https://github.com/marko-js/marko/commit/6eeeb97ea12efd591ad80a51f064f727f326cd39) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A function attribute no longer registers the getters of elements it takes as values, hoisted ones included, in more of the cases where no template that receives it calls it while rendering. On a dynamic tag whose name may only be imported Tags API templates or a falsy value (such as `input.show && Child`): when each template only calls the function from a handler, passes it on to a known child that only calls it, or spreads its input on an element. On a known tag or a `<define>`: when the child or body reads its input whole only in those ways. The server declares no getter for them and the client's is not kept for resume.

- [#4814](https://github.com/marko-js/marko/pull/4814) [`cb1aa26`](https://github.com/marko-js/marko/commit/cb1aa265dae3a528a2082414980afdaf2de91561) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<html-style>` the client renders has the page nonce (`$global.cspNonce`) before it enters the document where it sits directly in a `<try>` body, in a `@catch`, or with a spread. Under a `style-src` nonce policy Chromium 151 and Firefox 159 refused the style in those three places. A page with no `@catch` no longer bundles the runtime code that renders one.

- [#4806](https://github.com/marko-js/marko/pull/4806) [`404af43`](https://github.com/marko-js/marko/commit/404af438d04c655acb7e0fad8098bb30a59c1be9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink the form reset handler's frame callback.

- [#4815](https://github.com/marko-js/marko/pull/4815) [`38690f2`](https://github.com/marko-js/marko/commit/38690f25c036f95bf0aa44f4d19bf0861b68da9e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In optimized builds, a dynamic tag that switches between a native tag and a template whose generated id is spelled like the tag's name (`<${input.href ? "a" : Button}>` where `Button`'s id is `a`) now updates: switching to the native tag threw, and switching from the native tag to the template kept the native tag. In development, a native tag name the browser parses with other casing (`DIV`, or `foreignobject` inside `<svg>`) now reports an error when the tag updates after the page resumes, since it would be created again.

- [#4809](https://github.com/marko-js/marko/pull/4809) [`ecd655e`](https://github.com/marko-js/marko/commit/ecd655ecf5e46f6fc7cbdac8498f61cd1ebd2d57) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<try>` keeping its `@placeholder` up for good when a lazy tag under it is removed before it inserts, or throws to a nearer `@catch` as it does.

## 6.5.5

### Patch Changes

- [#4804](https://github.com/marko-js/marko/pull/4804) [`46e1580`](https://github.com/marko-js/marko/commit/46e1580f93e28b8a0efc5df41348ba3efce907a4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Name the runtime helpers only debug output calls `_debug_…`, so the debug runtime builds from the same entries as the optimized one.

- [#4800](https://github.com/marko-js/marko/pull/4800) [`f546c97`](https://github.com/marko-js/marko/commit/f546c974b4ef04e71b115e913b4110585f4cf4b3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Trim the client runtime: the scheduler runs its microtask flush and its trailing flush through one function.

- [#4805](https://github.com/marko-js/marko/pull/4805) [`8e442fb`](https://github.com/marko-js/marko/commit/8e442fb2dd9a34707b72a48612d9932c78ec766a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A value that a function reads from its scope slot later, such as a change handler an assignment calls, now renders its current value where its own signal renders it, rather than `undefined`.

- [#4803](https://github.com/marko-js/marko/pull/4803) [`eea62fd`](https://github.com/marko-js/marko/commit/eea62fd375326d44bcbd3071e5c0c896d7eca876) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render an `<await>` body once when its promise is replaced while pending: a superseded promise that settles before the flush replacing it no longer renders the body with its value, runs the body's effects twice, or renders `@catch` in place of the value that replaced it.

- [#4805](https://github.com/marko-js/marko/pull/4805) [`8e442fb`](https://github.com/marko-js/marko/commit/8e442fb2dd9a34707b72a48612d9932c78ec766a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a tag variable read by a function in its own tag's input, such as `<let/a={ v: b, self: () => a }/>`. The value no longer depends on itself, so the client no longer throws `Cannot access … before initialization` or leaves the value unset. Reading the variable outside a function in its own tag's name, arguments, spread attributes or attribute tags is now a compile error, as it already was in an attribute.
- Updated dependencies [[`956bb61`](https://github.com/marko-js/marko/commit/956bb61c7f468fbe33f6ead8ec04fe65683b60c0)]:
  - @marko/compiler@5.44.1

## 6.5.4

### Patch Changes

- [#4790](https://github.com/marko-js/marko/pull/4790) [`3cf8b54`](https://github.com/marko-js/marko/commit/3cf8b543343d26d18f5466fd6c1d7647c783d1a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A rest leaves out the change handler of a property picked beside it whenever the template assigns that property, through any name and even where the assignment is never used. `rest.valueChange` is then `undefined` and spreading the rest leaves it out, on the server and in the browser alike; before, the two could disagree and the result depended on whether the assignment was used.

- [#4790](https://github.com/marko-js/marko/pull/4790) [`3cf8b54`](https://github.com/marko-js/marko/commit/3cf8b543343d26d18f5466fd6c1d7647c783d1a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - On the server, a rest read only through keys it keeps is no longer copied; its pattern takes those keys, as the browser already reads them. A member such a rest would not have copied (inherited, or not enumerable) now renders on the server as it does in the browser.

- [#4792](https://github.com/marko-js/marko/pull/4792) [`1ee08e4`](https://github.com/marko-js/marko/commit/1ee08e4652df87c13d50f7b12f87537de1b701e3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix client code that reads or writes the `<html>` element (a dynamic attribute, a spread, an event handler or a tag variable) after a server render resumes. The element's resume comment followed `</html>`, after the page's last script, so the client never found the element; the resume data now tells the client to read it from `document.documentElement`. A `<body>` that client code reads now resumes the same way (`document.body`), so its `</body>` stays at the end of the document after the page's last script, as it already did for a `<body>` the client never reads.

- [#4790](https://github.com/marko-js/marko/pull/4790) [`3cf8b54`](https://github.com/marko-js/marko/commit/3cf8b543343d26d18f5466fd6c1d7647c783d1a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Calling a method of a rest (`rest.hasOwnProperty("id")`, `rest.format()`, `others[0]()`) calls it on the rest, as JavaScript does: the server render no longer throws a `ReferenceError`, and the client no longer calls it on the value the rest is taken from.

- [#4790](https://github.com/marko-js/marko/pull/4790) [`3cf8b54`](https://github.com/marko-js/marko/commit/3cf8b543343d26d18f5466fd6c1d7647c783d1a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A key a rest leaves out reads as `undefined` wherever it is read from the rest: picked by a tag variable (`<const/{ a: again }=rest/>`), read through a `<define>` body's rest param, or read from a rest taken inside an `<if>`. The browser read the key from the value the rest was taken from, or rendered nothing, and the server could throw.

## 6.5.3

### Patch Changes

- [#4761](https://github.com/marko-js/marko/pull/4761) [`7f75778`](https://github.com/marko-js/marko/commit/7f757786803d7f638175e69bac2782bd09adb877) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `$signal` read in a native tag's attribute or spread now aborts when that attribute re-runs or its tag is removed, rather than right after every render.

- [#4757](https://github.com/marko-js/marko/pull/4757) [`5607497`](https://github.com/marko-js/marko/commit/5607497d3324494064e89b903201685abf666544) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Generated names learn which names a template already uses from Babel's scope, which has recorded them, instead of walking the whole template again.

- [#4769](https://github.com/marko-js/marko/pull/4769) [`1cc46df`](https://github.com/marko-js/marko/commit/1cc46df816b75e172fb6d4e7ee5cfed073139317) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An element reference read as a value by a `<script>` above its tag and again as a value the server writes below it no longer fails the server render with an undefined getter.

- [#4762](https://github.com/marko-js/marko/pull/4762) [`5631611`](https://github.com/marko-js/marko/commit/56316115e3f2ddf55e604627051efc77fe00268f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A hoisted tag variable read only by code the server never runs (an event handler or `<script>`, or a function only event handlers read) no longer registers its getter for resume or creates one on the server, which never writes it.

- [#4789](https://github.com/marko-js/marko/pull/4789) [`bc5b704`](https://github.com/marko-js/marko/commit/bc5b7040c0d74312141a3ed300e5b30591f2c4ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The translator keeps each analysis's and output's state on the analysis or output it belongs to, instead of in module-level WeakMaps whose entries for finished compiles slowed garbage collection in long-running processes such as dev servers.

- [#4756](https://github.com/marko-js/marko/pull/4756) [`fc26b52`](https://github.com/marko-js/marko/commit/fc26b52691be100fa6d02e9876e58a0ff6adb083) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the stubs of debug-only helpers from the optimized runtime: only the debug runtime exports the helpers that debug output alone calls.

- [#4772](https://github.com/marko-js/marko/pull/4772) [`c3af14e`](https://github.com/marko-js/marko/commit/c3af14e638bb68c482c111fc029e9b588a392b29) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An array or object literal as a native tag's event or change handler, written in place (`onClick=[input.action]`) or named through a `<const>`, is now a compile error, instead of throwing when rendered in debug builds and when the event fires in optimized ones. A `<let>` `valueChange=` that names such a `<const>` is now a compile error too.

- [#4770](https://github.com/marko-js/marko/pull/4770) [`7dec312`](https://github.com/marko-js/marko/commit/7dec312bbd4932c3de5910e4d6ca6828abb4671a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Assigning a destructured tag parameter (`<define/Tag|{ value }|>` given `value:=count`, or `<for|{ value }|>`) no longer makes the server render throw a `ReferenceError` for its change handler.

- [#4774](https://github.com/marko-js/marko/pull/4774) [`025bbe3`](https://github.com/marko-js/marko/commit/025bbe3ce2d06e2496efeb278c244f1c6bb6c89a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A lazy tag or template the client renders after a resumed page's `load` trigger fired now loads without waiting for that trigger again, including while the module the trigger started is still loading.

- [#4767](https://github.com/marko-js/marko/pull/4767) [`e8f1c9a`](https://github.com/marko-js/marko/commit/e8f1c9a37baa38990cb3c90a35389cf22382e636) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag imported with a `load` trigger and rendered through a dynamic tag (`<${show ? Child : null}/>`) now waits for its trigger on a client render, as the tag written directly does, instead of loading as soon as it renders.

- [#4765](https://github.com/marko-js/marko/pull/4765) [`302a509`](https://github.com/marko-js/marko/commit/302a5093ccde687bbf09de15e4ce864a86850a76) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<let>` `valueChange=` that is certainly not a function, such as an array or object literal, a string built from input or a number, is now a compile error, as a literal constant already was. A value only known at run time that is not a function now throws a debug error naming `valueChange` when the `<let>` is assigned, instead of `scope[valueChangeAccessor] is not a function`.

- [#4777](https://github.com/marko-js/marko/pull/4777) [`977ae4d`](https://github.com/marko-js/marko/commit/977ae4d5ef05a25c0836f645a0a90d3be55ea2aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Checking whether a lazy module has loaded no longer converts the load triggers still waiting on it to a string each time.

- [#4783](https://github.com/marko-js/marko/pull/4783) [`f69bc0b`](https://github.com/marko-js/marko/commit/f69bc0b7193b01f3d51fc061dedcd427444efb5e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update a dynamic `<title>`, `<style>`, or `<script>` body by changing its text node in place instead of replacing it.

- [#4766](https://github.com/marko-js/marko/pull/4766) [`6fab332`](https://github.com/marko-js/marko/commit/6fab3321518cf34b4185d2350544354a826eb217) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Assigning a tag variable in a function invoked where it is written while rendering (`${(() => { count = 1 })()}`) is now the same compile error as assigning it outside a function, and a debug build throws when a `<let>` is assigned while its scope first renders in the browser.

- [#4768](https://github.com/marko-js/marko/pull/4768) [`4d46a2a`](https://github.com/marko-js/marko/commit/4d46a2a2598e37d58724e925e58af2e950a63300) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A class name may now appear only once in a `class` value, and debug builds no longer write a `class` or `style` value's parts out again in a separate check on every render. The compiler rejects a repeated literal name, such as `class=["a", "b a"]`, and in development the server throws as it writes a class with a repeated name, which checks every combination of a few toggles as the template's module loads. The server also checks in development that a style property appears in only one part of a `style` value.

- [#4764](https://github.com/marko-js/marko/pull/4764) [`4351da0`](https://github.com/marko-js/marko/commit/4351da0e9ccc570fe7ae3b290ed15c6b711d60ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A toggled class's names must be one space apart, as the client splits them: a literal key spaced otherwise (`{ "a  b": on }`) is a compile error, and debug builds throw for a style import read spaced otherwise. The debug class check no longer reports an empty class name for literal parts with extra whitespace, and the client adds or removes a toggled class's several names in one call.

- [#4760](https://github.com/marko-js/marko/pull/4760) [`bb54d4b`](https://github.com/marko-js/marko/commit/bb54d4b3e939e8dd3247038d1b661fd69cc349e3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A destructuring assignment to tag variables in a function nested in a render value (such as a handler an inline function returns) no longer writes them again with `undefined` on the client.

- [#4771](https://github.com/marko-js/marko/pull/4771) [`d790870`](https://github.com/marko-js/marko/commit/d79087096d6f02e303f3e406f51823224b67700a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A native tag attribute whose whole value is `$signal` (as a `class` object's value, a controlled attribute, or beside a spread) no longer compiles to an unbound `$signal`, which threw a `ReferenceError`.

- [#4776](https://github.com/marko-js/marko/pull/4776) [`6abd02f`](https://github.com/marko-js/marko/commit/6abd02f983657879e2fd20befd92561b4422f24e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Trim the client runtime: values that are never `null` are tested with `== null`, and a resume payload's scopes are applied by their truthiness rather than `Array.isArray`.

- [#4778](https://github.com/marko-js/marko/pull/4778) [`fa6b530`](https://github.com/marko-js/marko/commit/fa6b530d4025440d910a33a9b30450e2954bec70) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop reporting a lazy tag's failed input chunk as an unhandled rejection when its setup chunk failed too and `<try>` already caught the failure.

- [#4786](https://github.com/marko-js/marko/pull/4786) [`a0fd64e`](https://github.com/marko-js/marko/commit/a0fd64edcbe2edebd65e91d957c9215d5a6c9926) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A server render keeps the registrations bound to its scopes (functions, tag variables, element getters) in a map of its own instead of a global `WeakMap`, and a registered function that reads nothing from the render is created and registered once when its template loads. This reduces garbage collection on pages with many such registrations.

- [#4775](https://github.com/marko-js/marko/pull/4775) [`90fc0cf`](https://github.com/marko-js/marko/commit/90fc0cffe33e35ed05531d6cf8050880612ec95b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Assigning a destructured value whose change handler the same pattern names after it (`<child/{ value, valueChange }/>`, `|{ value, valueChange }|`) now calls that handler by the author's name instead of a second, generated one. A renamed handler (`{ valueChange: onValue, value }`) no longer makes the server output declare it twice, which failed to compile. An assignment in a function a render-time value creates (`[1].map((valueChange) => () => { value = 1 })`) now calls the handler even where an inner name shadows it, instead of throwing that it is not a function.

- [#4773](https://github.com/marko-js/marko/pull/4773) [`a582c89`](https://github.com/marko-js/marko/commit/a582c899aac86018e09efa3a6637f270d407f98d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An element reference read as a value only by code the server never runs (an event handler or `<script>`, or a function only event handlers read) no longer registers its getter for resume or creates one on the server.
- Updated dependencies [[`bc5b704`](https://github.com/marko-js/marko/commit/bc5b7040c0d74312141a3ed300e5b30591f2c4ad), [`f019ff6`](https://github.com/marko-js/marko/commit/f019ff6fa1de68b624bc3240722dcbc2603412cc), [`f019ff6`](https://github.com/marko-js/marko/commit/f019ff6fa1de68b624bc3240722dcbc2603412cc), [`19d3136`](https://github.com/marko-js/marko/commit/19d31365957b1786d755f7e8017c187cd7143f3b)]:
  - @marko/compiler@5.44.0

## 6.5.2

### Patch Changes

- [#4741](https://github.com/marko-js/marko/pull/4741) [`74a44ad`](https://github.com/marko-js/marko/commit/74a44ad3dec6fbbf32f7ce5726b4734e16787a9d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Explain how to act on `<let>` writes when it is given an event handler such as `onChange`, and how to bind with a fallback when `:=` is given `??` or `||`.

- [#4753](https://github.com/marko-js/marko/pull/4753) [`b2b661e`](https://github.com/marko-js/marko/commit/b2b661e38aa21cba54324b73080b93accad27e47) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `style` property may now appear only once across a `style` value. A repeat the compiler can see, such as `style=["color:blue", { color: tint }]` or `style=[{ color: a }, { color: b }]`, is a compile error, and one known only while rendering, such as an imported part that also sets `color`, throws in development. Before, the server wrote every declaration so the later one won, while the client could keep one in the template and update the other alone, so the two disagreed. Give each property one source, such as `style={ color: tint ?? "blue" }`.
  
  In exchange more `style` values update one property at a time: an imported part such as `style=[base, { color: tint }]` stays in the template, and only `color` updates when `tint` changes.

- [#4752](https://github.com/marko-js/marko/pull/4752) [`ab416ad`](https://github.com/marko-js/marko/commit/ab416ad05adf7128622a9b5f079f9a95017d895b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix values lost on resume when a template or `<define>` renders itself, or reads the tag variables of several calls to one `<define>`: content an outer instance passes down reads the outer instance's values, and a tag variable no longer takes another instance's state for its own.

- [#4750](https://github.com/marko-js/marko/pull/4750) [`0eec052`](https://github.com/marko-js/marko/commit/0eec05218b7aaa0435e925858bd4a865b9c2df2e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix dynamic tag names typed wrongly from a named import of a template or a number beside a template. A tag name that is a hoisted `<const>` whose value is certainly not a function (`<${Tag}/>` above `<const/Tag=Child/>`) no longer compiles: it read the value from outside the tag that declares it, so it rendered even where that tag did not. A native tag's event or change handler that is certainly a truthy value other than a function (`onClick=(input.x ? "a" : "b")`, `onClick=("alert" + input.y)`, or a `<const>` holding a string) no longer compiles.
- Updated dependencies [[`7257bdc`](https://github.com/marko-js/marko/commit/7257bdc2e7eedc2e1f6e0bc7d53f83d997e69dbe), [`7257bdc`](https://github.com/marko-js/marko/commit/7257bdc2e7eedc2e1f6e0bc7d53f83d997e69dbe), [`7c37c20`](https://github.com/marko-js/marko/commit/7c37c2016b849260c683813c6f35acf2b70b7246)]:
  - @marko/compiler@5.43.6

## 6.5.1

### Patch Changes

- [#4742](https://github.com/marko-js/marko/pull/4742) [`6210a47`](https://github.com/marko-js/marko/commit/6210a47517c0440ca10e1c1f432d7cb85cf7e0a2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `<for>` rows, `<await>` and `<@catch>` bodies receive their params as arguments instead of an array, removing an allocation per row, settle and catch. `<for>` and `<@catch>` now reject rest params, and `<@catch>` a second param, at compile time, as `<await>` already did.

## 6.5.0

### Minor Changes

- [#4732](https://github.com/marko-js/marko/pull/4732) [`e06cace`](https://github.com/marko-js/marko/commit/e06cace2fe9c8c165f1e78e15322b4baebc1116e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the `Marko.TemplateOf<Signature>` type: a template typed by its signature as a tag, such as a generic template's `<T>(input: Input<T>) => Return<T>`, so that a declaration can state a generic template's type with Marko's public types alone.

### Patch Changes

- [#4708](https://github.com/marko-js/marko/pull/4708) [`6ef72e0`](https://github.com/marko-js/marko/commit/6ef72e0651916305481e47eb9ac71f0cb271dd55) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A recursive `<define>` whose recursive call passes a param back (`depth=depth - 1`) now writes server data for that param only where its outer calls do, instead of guarding it at runtime in every render.

- [#4710](https://github.com/marko-js/marko/pull/4710) [`e3b829c`](https://github.com/marko-js/marko/commit/e3b829c15f071d41b12aee84d063ae3581b0151c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile a recursive tag whose values branch and rejoin before it passes them back to itself in time linear in its size, instead of doubling with every branch.

- [#4715](https://github.com/marko-js/marko/pull/4715) [`6b8d09a`](https://github.com/marko-js/marko/commit/6b8d09aee25e8c71a1eb8693d4561a1a7e785740) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The deprecated `<attrs>` and `<effect>` tags no longer make an interop template Tags API: a template whose only Tags API sign was one of them is now Class API, which has neither tag (mark it `<!-- use tags -->` or move it into a `tags/` directory).

- [#4712](https://github.com/marko-js/marko/pull/4712) [`7b8c967`](https://github.com/marko-js/marko/commit/7b8c967f7d2c657720db9fde505588c5c11b5366) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile faster by looking for a child `<return>` a render waits for only in sections with a tag variable that holds one.

- [#4711](https://github.com/marko-js/marko/pull/4711) [`4559697`](https://github.com/marko-js/marko/commit/45596976c9de6a45ee89cc56b124c99e90992538) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run the effects and event handlers of a `<try>` that finishes loading while an enclosing `<try>` is still pending, which were dropped.

- [#4704](https://github.com/marko-js/marko/pull/4704) [`ae6e5c0`](https://github.com/marko-js/marko/commit/ae6e5c07ddb212327c0000d31c1711e150fd29b1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<for>` key read through a `<const>` rendering empty when content in a resumed row, such as an `<if>` toggled by state outside the loop, is shown again.

- [#4727](https://github.com/marko-js/marko/pull/4727) [`e5031a6`](https://github.com/marko-js/marko/commit/e5031a6bbca36a614328d38428f54b040ce8a563) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `$global.cspNonce` now always reaches the client `$global`, so a `<script>` or `<style>` rendered in the browser gets the nonce without listing it in `serializedGlobals`.

- [#4716](https://github.com/marko-js/marko/pull/4716) [`bbd8075`](https://github.com/marko-js/marko/commit/bbd8075179f7bb2e44c33f74cc4b14d26bce70e4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A page entry walks the templates each template's analysis loaded rather than loading each again through the entry, so a compile whose analyses are cached reads none of them from disk, and a Marko 5 project's page entry imports a root that several templates reach once.

- [#4729](https://github.com/marko-js/marko/pull/4729) [`33d16eb`](https://github.com/marko-js/marko/commit/33d16eb627e3e93a7ab995c81ca3b20e31270ff7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Server output inlines a write guard read only once instead of declaring it, since the section's marker guard is now built only where it is used.

- [#4718](https://github.com/marko-js/marko/pull/4718) [`d0a4eba`](https://github.com/marko-js/marko/commit/d0a4ebaf88dd90d28b92c753c77a945cb3eeba21) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the html runtime's generator patch out of the translator, so loading the compiler no longer replaces `next` on every generator in the build process.

- [#4707](https://github.com/marko-js/marko/pull/4707) [`9b3c45e`](https://github.com/marko-js/marko/commit/9b3c45ebe11878a382bc7f8416f682db6f082127) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Server output for a `<define>` no longer keeps a write guard group that nothing writes, which shifted the index of every later guard.

- [#4705](https://github.com/marko-js/marko/pull/4705) [`1382bad`](https://github.com/marko-js/marko/commit/1382bad4020d1d110865ddc61642adabaa600633) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a value that reads a property of something computed from a tag variable (`<child/r/>`, `<const/o={ ...r }/>`, then `${o.a + other}`) rendering before the tag's `<return>` updates, which left stale text after an update and showed `NaN` when rendered in the browser.
- Updated dependencies [[`bbd8075`](https://github.com/marko-js/marko/commit/bbd8075179f7bb2e44c33f74cc4b14d26bce70e4), [`732f283`](https://github.com/marko-js/marko/commit/732f283d1ce1d3aba2778cd9b86344b24a8df8ef), [`942b5e6`](https://github.com/marko-js/marko/commit/942b5e60bb6536e4225a02c4e9d91b39f6d7907f)]:
  - @marko/compiler@5.43.5

## 6.4.16

### Patch Changes

- [#4700](https://github.com/marko-js/marko/pull/4700) [`571d80c`](https://github.com/marko-js/marko/commit/571d80ca0af2170e721a558946974b6b4cd9ef73) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a function passed to a custom tag and returned by its `<return>` failing to serialize, so calling it in the browser after a change threw.

- [#4700](https://github.com/marko-js/marko/pull/4700) [`1b9e2ff`](https://github.com/marko-js/marko/commit/1b9e2ff2640e6cfbb582525d4d889348065f803b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The compiler no longer crashes on content passed into a recursive call of its own template.

- [#4701](https://github.com/marko-js/marko/pull/4701) [`745ec5a`](https://github.com/marko-js/marko/commit/745ec5aba557cf06380cfaf7a24f953b471e9e36) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Detect a template's API in the interop translator without building a NodePath for every node.

- [#4696](https://github.com/marko-js/marko/pull/4696) [`0ef16f4`](https://github.com/marko-js/marko/commit/0ef16f4bdc61cc7e1a15db09d69e2eedee45856f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink server code for values whose resume marker is never written, such as a `<define>` param every call passes a constant: the server writes the value directly instead of calling a marker helper that writes nothing.

- [#4698](https://github.com/marko-js/marko/pull/4698) [`11234cf`](https://github.com/marko-js/marko/commit/11234cfc7f65dfe82ae93d25a408ed5f9fed5520) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Speed up DOM compiles of templates that call tags with many params.

- [#4699](https://github.com/marko-js/marko/pull/4699) [`058d41a`](https://github.com/marko-js/marko/commit/058d41ae5496a6e045ee2c82d82953a230ce0d94) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resumed text merging where a template renders its content and spreads its input into a call to itself.
- Updated dependencies [[`3de9831`](https://github.com/marko-js/marko/commit/3de98312d4ab8b55bfb236f8956755bf170433a6), [`5974785`](https://github.com/marko-js/marko/commit/5974785847c3e3acadc7737a7c0c205900ed0b66), [`042f0bd`](https://github.com/marko-js/marko/commit/042f0bd15c4365f20a0f31c8aeebaf277bcf6c0e), [`11234cf`](https://github.com/marko-js/marko/commit/11234cfc7f65dfe82ae93d25a408ed5f9fed5520)]:
  - @marko/compiler@5.43.4

## 6.4.15

### Patch Changes

- [#4685](https://github.com/marko-js/marko/pull/4685) [`01b6843`](https://github.com/marko-js/marko/commit/01b6843f02e0dc82fd76111634cc116771bc2b55) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A streamed page no longer loses the content and event handlers that arrive after another script (a tag manager, a browser extension) appends a node to `<body>` or `<html>` mid-stream, and a stateful `<body>` no longer hides out-of-order content streamed after it.

## 6.4.14

### Patch Changes

- [#4683](https://github.com/marko-js/marko/pull/4683) [`97439f3`](https://github.com/marko-js/marko/commit/97439f3becfafc1961bca2d029ac5dd9caa253d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Type `role` from the current WAI-ARIA 1.2, Graphics-ARIA and DPUB-ARIA 1.1 roles and accept any other role or fallback role list, and accept every token list for `aria-relevant` and `aria-dropeffect`.

- [#4683](https://github.com/marko-js/marko/pull/4683) [`97439f3`](https://github.com/marko-js/marko/commit/97439f3becfafc1961bca2d029ac5dd9caa253d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Accept the module preload destinations (`json`, `text`, worklets and workers) for `<link as>`, lower-case `<meta http-equiv>` keywords, a missing value for `aria-sort` and `<feDisplacementMap>`'s channel selectors, and `<feTurbulence stitchTiles>` in place of the misspelled `stichTiles`.

- [#4683](https://github.com/marko-js/marko/pull/4683) [`97439f3`](https://github.com/marko-js/marko/commit/97439f3becfafc1961bca2d029ac5dd9caa253d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Mark the attributes HTML lists as obsolete (`contextmenu`, `<menu type>` and `label`, `<area hreflang>`, `<object usemap>`) and the SVG ones SVG 2, Filter Effects and CSS Masking removed or deprecated (`externalResourcesRequired`, `zoomAndPan`, `kerning`, `glyph-orientation-horizontal`, `glyph-orientation-vertical`, `color-rendering`, `enable-background`, `clip`) as deprecated, so editors strike them through.

- [#4683](https://github.com/marko-js/marko/pull/4683) [`97439f3`](https://github.com/marko-js/marko/commit/97439f3becfafc1961bca2d029ac5dd9caa253d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Type the `on-*` event aliases (and Marko 5's deprecated lower-cased ones) from their handler on the declaring interface instead of polymorphic `this`, which made TypeScript 5 and 6 fail with "Type instantiation is excessively deep and possibly infinite" (TS2589) when a mapped type or intersection over a native tag's attributes redeclared an alias.

## 6.4.13

### Patch Changes

- [#4674](https://github.com/marko-js/marko/pull/4674) [`afc52a9`](https://github.com/marko-js/marko/commit/afc52a933bd089ebfcfcd138811ca52d0580801a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run the params of content that no tag calls (a native tag's content, a falsy-named dynamic tag's body, a `<try>` placeholder) with no arguments on the client, as the server renders it, so values derived from absent params render.

- [#4676](https://github.com/marko-js/marko/pull/4676) [`2d8b623`](https://github.com/marko-js/marko/commit/2d8b623e0f0ec83e73787ed148b322df892dd62d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error at compile time when a `<try>`'s `<@placeholder>` declares parameters, since nothing passes it arguments.

- [#4677](https://github.com/marko-js/marko/pull/4677) [`e382f12`](https://github.com/marko-js/marko/commit/e382f1202351d7c8256ec1c3191885e666e70324) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Document the core tags with a doc comment above their `Input` type, in place of the descriptions their taglibs dropped. Language servers that read these comments show them when a tag is hovered or completed, and strike through the replaced `<effect>`. Marko 5's `<await>` no longer declares its `@then`, `@catch` and `@placeholder` as nested tags, which only fed editor completions.

- [#4677](https://github.com/marko-js/marko/pull/4677) [`e382f12`](https://github.com/marko-js/marko/commit/e382f1202351d7c8256ec1c3191885e666e70324) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the editor-only attribute and autocomplete metadata from core tag definitions, which the taglib loader no longer reads.
- Updated dependencies [[`012a7e1`](https://github.com/marko-js/marko/commit/012a7e1978cacb8203bf2dd94cac78e9379416ba), [`e382f12`](https://github.com/marko-js/marko/commit/e382f1202351d7c8256ec1c3191885e666e70324)]:
  - @marko/compiler@5.43.0

## 6.4.12

### Patch Changes

- [#4666](https://github.com/marko-js/marko/pull/4666) [`8719e0b`](https://github.com/marko-js/marko/commit/8719e0bc4ae75b4fc5ae2443dd7ea30a578b8df5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An `<if>` or `<for>` whose condition reads a tag variable its child's `<return>` changes in the browser now links each branch's owner from its resume marker instead of serializing it, as one reading client-assigned state already did.

- [#4670](https://github.com/marko-js/marko/pull/4670) [`1885815`](https://github.com/marko-js/marko/commit/18858150b17a3e69a029fe5543585262eb46b2da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag whose name computes a value from passed content, such as `<${open && input.content}/>`, or `<${open ? content : undefined}/>` in a `<define>`, now compiles and renders that value: its caller no longer imports a `$input_content_direct` signal the child never exports, nor renders the content in place of the computed name.

- [#4649](https://github.com/marko-js/marko/pull/4649) [`0905a25`](https://github.com/marko-js/marko/commit/0905a2571e7815f77b9f72c6215667d111ddb195) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the range markers around content that starts or ends with a `<define>` call, such as a `<for>` row, an `<if>` branch or a template rendering a `<define>` declared above it: the client clones two fewer comment nodes per row (four for a template whose edge is a `<define>` call, rendered in a loop), and the server writes one fewer comment per row or branch.

- [#4669](https://github.com/marko-js/marko/pull/4669) [`5c837ed`](https://github.com/marko-js/marko/commit/5c837edc0b97aa71730500eabce6fe89421efedf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Read members of a `<define>` or `<id>` tag variable without optional chaining, since neither is ever nullish.

- [#4658](https://github.com/marko-js/marko/pull/4658) [`5567818`](https://github.com/marko-js/marko/commit/5567818c3280e5d219b8afa15c62b531adb7ebcd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` param that every call passes as a constant no longer makes the server send what only that param's changes would read, such as a closure value or the `<define>` itself, a function nothing would send is no longer registered for resume, and a rest nothing would send is declared in the branch that renders it instead of outside it.

- [#4665](https://github.com/marko-js/marko/pull/4665) [`5d9472e`](https://github.com/marko-js/marko/commit/5d9472e9e87c3bd74980bcd6a989c5df49ad80ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A function whose readers' reasons name template params no write guard groups together compiles again, instead of failing with "cannot ask for a param reason group that was not analyzed".

- [#4660](https://github.com/marko-js/marko/pull/4660) [`fd28aca`](https://github.com/marko-js/marko/commit/fd28aca9523fa9668b240a1b02a2a53ba5348789) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Class API content that a Tags template renders now updates in place on its Class parent's later rerenders, so Class components inside it keep their state, and it reads the real `out.global` in a production build. A Class template that takes no input also renders as a native tag's `content`, as a Tags template does.

- [#4672](https://github.com/marko-js/marko/pull/4672) [`f8ce4c7`](https://github.com/marko-js/marko/commit/f8ce4c7ec6effa803eadf397ae39e2898ab55c68) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix lazily loaded tags nested in other lazily loaded tags staying inert on resume: one whose module loads before its parent's and renders content, a template or a function the parent passes it, and lazily loaded tags that import each other and each read a value the other passes.

- [#4653](https://github.com/marko-js/marko/pull/4653) [`1b49ca4`](https://github.com/marko-js/marko/commit/1b49ca4fc912e71ce0e9b8c48935ce0115d6ce87) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag rendering a native element writes its content as a static native tag does, without branch markers inside the element.

- [#4671](https://github.com/marko-js/marko/pull/4671) [`49f6b7a`](https://github.com/marko-js/marko/commit/49f6b7ae8e9e33d68f079d7db1b2f4a6e6ad55f8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<@content>` attribute tag is now a compile error under any tag, since a tag's `content` is its body: write it as the tag's body, or pass it with `content=`. Attribute tags under a native tag are an error too: a compile error on a native tag or on a dynamic tag whose name only resolves to native tags, and an error in debug builds when a dynamic tag renders a native tag with an attribute tag in its input. A native tag's content, from `content=`, a spread or a dynamic tag, is body content, a `<define>` tag variable or attribute tag holding it, or a falsy value; anything else is an error in debug builds.

- [#4655](https://github.com/marko-js/marko/pull/4655) [`64835e1`](https://github.com/marko-js/marko/commit/64835e18c64a02c01b141e18c50c384b25a639e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An attribute tag whose dynamic attributes or spread a child reads through a rest (`<const/{ item: { content, ...attrs } }=input/>`) updates on a resumed page instead of throwing.

- [#4660](https://github.com/marko-js/marko/pull/4660) [`fd28aca`](https://github.com/marko-js/marko/commit/fd28aca9523fa9668b240a1b02a2a53ba5348789) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - On a page with Class API components, a Tags `<define>`, attribute tag or template module namespace (`import * as Child from "./child.marko"`) rendered through a dynamic tag no longer fails with `Invalid dynamic tag value` or remounts on the first update after resume, and an attribute tag with no content renders the dynamic tag's body as it does without them.

- [#4660](https://github.com/marko-js/marko/pull/4660) [`fd28aca`](https://github.com/marko-js/marko/commit/fd28aca9523fa9668b240a1b02a2a53ba5348789) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - On a page with Class API components, a Tags template renders a Class parent's content or attribute tag body wherever it renders content, through a native tag spread (`<div ...input.foo/>`), `content=` or a dynamic tag; a dynamic tag also renders one forwarded through a Class component. These previously rendered nothing or failed with `Invalid dynamic tag value`.

- [#4663](https://github.com/marko-js/marko/pull/4663) [`296f719`](https://github.com/marko-js/marko/commit/296f719228407b7643d015118c6c01d2631819cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The Class API interop layer loads from its own `@marko/runtime-tags/dom/compat.feat` and `@marko/runtime-tags/html/compat.feat` entries instead of the main `dom` and `html` entries, so only pages that mix in Class API components load it, and the server and development runtimes of a Tags-only app no longer include it. `marko` now depends on the exact `@marko/runtime-tags` version it ships with; an earlier `marko` cannot load this layer from a newer `@marko/runtime-tags`, so upgrade both together.

- [#4647](https://github.com/marko-js/marko/pull/4647) [`3bc26a9`](https://github.com/marko-js/marko/commit/3bc26a98f0227c86d07d381e272ba9895692d057) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix content or attribute tags a recursive `<define>` renders with arguments failing every server render with "Unable to serialize".

- [#4654](https://github.com/marko-js/marko/pull/4654) [`8289fb4`](https://github.com/marko-js/marko/commit/8289fb49800ddb8f8b4987dc75a6170317e78654) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Read a property of a rest element as the rest's, not the object it came from, when the same handler also reads that object (an excluded property read the object's value instead of `undefined`).

- [#4656](https://github.com/marko-js/marko/pull/4656) [`b3d8818`](https://github.com/marko-js/marko/commit/b3d881824590266ac0191cef4f08e282dc046ca7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A spread into a custom tag whose input rest leaves out a property named like the rest itself (`<const/{ rest: x, ...rest }=input/>`) no longer generates a duplicate parameter, which failed to build.

- [#4666](https://github.com/marko-js/marko/pull/4666) [`8719e0b`](https://github.com/marko-js/marko/commit/8719e0bc4ae75b4fc5ae2443dd7ea30a578b8df5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content that reads a tag variable and resumes after the tag that declares it, such as an `<await>` body behind a `@placeholder` or content in nested lazy tags, now shows the value the child's `<return>` changed it to on the client before that content arrived, where it showed the server's value and missed the change. In `<for>` rows inside nested lazy tags, a debug render no longer throws "Unable to serialize a value shared between independently lazy loaded content" and an optimized one no longer drops a later row's update.

- [#4660](https://github.com/marko-js/marko/pull/4660) [`fd28aca`](https://github.com/marko-js/marko/commit/fd28aca9523fa9668b240a1b02a2a53ba5348789) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - On a page with Class API components, a dynamic tag given data that has a renderer's key, such as an `id` property in a development build (a Class API attribute tag with an `id` attribute forwarded to a Tags child), no longer mistakes it for a template and fails; it renders the body as for any other non-template value.

- [#4657](https://github.com/marko-js/marko/pull/4657) [`ea7bcc8`](https://github.com/marko-js/marko/commit/ea7bcc82dacf182c9a0cd4401104ac5d35b2d604) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Read a template's input and return types from `Marko.Template` alone, rather than also from a member that only the language tools' generated types define, and type the result of a Marko 5 template's `mount` with its return type.
- Updated dependencies [[`fcb6837`](https://github.com/marko-js/marko/commit/fcb6837e73458e202b8eb575b94f02185573d44a)]:
  - @marko/compiler@5.42.18

## 6.4.11

### Patch Changes

- [#4634](https://github.com/marko-js/marko/pull/4634) [`589dda1`](https://github.com/marko-js/marko/commit/589dda19acd420d2942a7100e522df6e9313eb6b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A static nullish `valueChange` written as the first attribute of an attribute-backed `<input>` (`type="checkbox"`, `"radio"`, `"hidden"`, …) now compiles the same as one written anywhere else among its attributes.

- [#4626](https://github.com/marko-js/marko/pull/4626) [`cd3c1bc`](https://github.com/marko-js/marko/commit/cd3c1bca9d847804734a38c58118605377366b74) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a client crash (`$…_content__setup is not defined`) when a `<define>` in a `<for>` body reads only the loop's key and its own params, and is rendered statically (`<D/>`) or dynamically (`<${D}/>`).

- [#4641](https://github.com/marko-js/marko/pull/4641) [`37b12d1`](https://github.com/marko-js/marko/commit/37b12d196891e4a423f06b6c20be27f4fb83300d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Build an attribute tag or input object once when the child only spreads it onto an element or invokes the functions in it, instead of rebuilding it whenever state its handlers read changes.

- [#4645](https://github.com/marko-js/marko/pull/4645) [`4ff0791`](https://github.com/marko-js/marko/commit/4ff079100e4a1b6f4d94c332a525df4e1f60d1ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A keyed `<for>` inside an `<if>`, `<await>`, `<try>`, another `<for>` or tag content now keeps its O(1) row selection: when the loop compares its key to a value declared further out (`class=(selected === row.id && "danger")`), a change updates only the previous and next selected rows instead of every row subscribing to the value.

- [#4643](https://github.com/marko-js/marko/pull/4643) [`6cfc211`](https://github.com/marko-js/marko/commit/6cfc2119bdace8f1e1d947974432b00711d1a230) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip the escape scan for numbers in server-rendered text, which renders numeric-heavy pages faster.

- [#4603](https://github.com/marko-js/marko/pull/4603) [`7183eb4`](https://github.com/marko-js/marko/commit/7183eb4627b48be27559096e6789b071ed6f5e9d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink client code for `<for to>` and `<for until>` loops: a loop whose `from` and `step` are constants uses the unkeyed loop, which needs no reordering, and an omitted or default `from` (0) or `step` (1) is no longer passed to the loop.

- [#4644](https://github.com/marko-js/marko/pull/4644) [`33e9ebf`](https://github.com/marko-js/marko/commit/33e9ebf41d85966d35edebdb16c5f61d4b439260) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write compiler-generated change handlers (`:=`) and attribute tag `<for>` callbacks, and a few runtime closures, as expression-bodied arrows, which minify smaller.

- [#4618](https://github.com/marko-js/marko/pull/4618) [`6f6f929`](https://github.com/marko-js/marko/commit/6f6f929d0f8fcc9bb9a950bdd567b20e38bebb1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumed `<define>` body or `<for>` row that combines a value of the template its parent always writes (such as `input.p1` a `<script>` also reads) with one of its own (a param or `<let>`): when its own value changed on the client, it threw reading the template's value, since the link to its owner scope was not written.

- [#4637](https://github.com/marko-js/marko/pull/4637) [`fce28ac`](https://github.com/marko-js/marko/commit/fce28ac65de98cbe967c91ab08f71b6717bc920b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the wording of compile errors: `<return>` names its control-flow parent without quotes, `<style>`'s html-attribute error links the `<style>` and `html-style` docs like `<script>`'s, and a range `<for>` suggests `by=(num) => ...` for a string `by`.

- [#4617](https://github.com/marko-js/marko/pull/4617) [`066f9a3`](https://github.com/marko-js/marko/commit/066f9a314606052f8198628279d462ed79e13abc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<for>` whose bound or list reads several values, or a child tag's returned value, updating its rows before it adds or removes them: rows it was about to remove were updated with the new values first, which threw where a row read by index (`${input.items[i].name}` after `input.items` shrank) and rewrote a removed row's selected state. Rows now update after the loop settles them.

- [#4632](https://github.com/marko-js/marko/pull/4632) [`7048535`](https://github.com/marko-js/marko/commit/704853532e1f7eee1ea4e88ab925992b4a9e7be3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumed `<for>` whose bound or list reads a child tag's returned value that cannot change in the browser (one computed from server-only input), together with state the browser changes: the child's scope offset is not written for it, so the rows' update was ordered `NaN` and could run before the loop removed rows, throwing where a row read by index or leaving a removed row's selection behind. A loop's rows update now queues like the loop's value does, in its own slot after the owner's renders, so it falls back to the owner's order the same way.

- [#4640](https://github.com/marko-js/marko/pull/4640) [`f4fc401`](https://github.com/marko-js/marko/commit/f4fc40185f33f0f4a2e5b199fc081a5ef41be2ff) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `Cannot drop a merged reference` when a recursive tag call passes content the tag never renders and that content holds control flow such as `<if>` or `<for>`.

- [#4642](https://github.com/marko-js/marko/pull/4642) [`e2c7630`](https://github.com/marko-js/marko/commit/e2c76309e2992b1b2e8080bb69889ffea3e43c94) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve a branch's parsed markup from its content instead of rebuilding a cache key from the whole template on every clone, which speeds up creating loop rows and conditional branches.

- [#4634](https://github.com/marko-js/marko/pull/4634) [`589dda1`](https://github.com/marko-js/marko/commit/589dda19acd420d2942a7100e522df6e9313eb6b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In a Tags template compiled alongside Marko 5, `out["global"]` now reads `$global` like `out.global`, and `out[global]` (a variable named `global`) is now the "Only `out.global` is supported" compile error instead of silently reading `$global`.

- [#4635](https://github.com/marko-js/marko/pull/4635) [`adc765e`](https://github.com/marko-js/marko/commit/adc765ec63af9b25dd522a5e67e9fae3f6551069) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A binding used as a computed member key on an assignment, such as `obj[key] = 1`, is now only read: a `<const>` rest binding there no longer fails to compile, and other keys keep their per-property updates.

- [#4610](https://github.com/marko-js/marko/pull/4610) [`13f8aa1`](https://github.com/marko-js/marko/commit/13f8aa1d537b205654cc5aaa2744890e4d572d76) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix cleanup on a resumed page when a `<for>` or `<if>` removes content that has no resume marker of its own, such as a child tag's static `<for>` rows, or a tag whose content is only another tag: removing it now aborts its `$signal`, runs its `onDestroy` and stops its updates, as a client render does.

- [#4638](https://github.com/marko-js/marko/pull/4638) [`fb05fb1`](https://github.com/marko-js/marko/commit/fb05fb186f498f51463706c5134a531e18ac6f18) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Attribute tag content whose only client code is a `<return>` of its `<for>` param no longer throws `Cannot set properties of undefined (setting 'returns')` as its module loads in a debug build.

- [#4620](https://github.com/marko-js/marko/pull/4620) [`23aed68`](https://github.com/marko-js/marko/commit/23aed68c08be9924e51cb9b22cf657638fa468e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When a migrator or transform builds a node without a source location, compile errors and diagnostics about it now mark the nearest part of the template that has one (the node's first located part, its attribute or its tag) instead of failing with "Cannot read properties of undefined", pointing at the start of the file, or pointing at an unrelated `await`.

- [#4631](https://github.com/marko-js/marko/pull/4631) [`94223f7`](https://github.com/marko-js/marko/commit/94223f77540af034091e3db111f4150612d7271b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the `undefined` argument a `<let>` without an initial value passed to its signal in client output.

- [#4611](https://github.com/marko-js/marko/pull/4611) [`81b2751`](https://github.com/marko-js/marko/commit/81b27514ad7ab986a2e5bef1dc977d903f79308f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Migrate Marko 5's `out.global` to `$global` only in Tags templates that the interop translator (`marko`) compiles, so a Tags-only project no longer rewrites `out`, and leave the scope crawl after migration to the compiler. Also skip binding lookups for identifiers the translator never rewrites.

- [#4636](https://github.com/marko-js/marko/pull/4636) [`fdf683d`](https://github.com/marko-js/marko/commit/fdf683d0a722b67ed91676de335074667a183987) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag named like a JavaScript built-in (`<Map/>`, `<Date/>`) with no tag file now reports "Unable to find entry point" instead of "Local variables must be in a dynamic tag", since nothing declares that name.

- [#4602](https://github.com/marko-js/marko/pull/4602) [`e5c5bcd`](https://github.com/marko-js/marko/commit/e5c5bcdfcc4389e2a1066ca80d5d5d8c2312111f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write a native tag's object literal spread (`<div ...{ id: "x", onClick() {} }>`) as the attributes it names, so static ones join the markup and the tag no longer resumes for the spread alone.

- [#4607](https://github.com/marko-js/marko/pull/4607) [`68efc83`](https://github.com/marko-js/marko/commit/68efc8393385396b52f623c407e01bba57a4ba05) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip creating an `AbortController` for an expression that only uses `$signal` to set `onabort`; its cleanup runs directly on teardown.

- [#4613](https://github.com/marko-js/marko/pull/4613) [`fd9b1e0`](https://github.com/marko-js/marko/commit/fd9b1e00617e8bf232ce07809fc258a6939f7b6d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write a single-use derived value's client update where it is computed, dropping a function and a call for each (a `<for>` item's property, a one-use `<const>`).
- Updated dependencies [[`4a5e758`](https://github.com/marko-js/marko/commit/4a5e7582b4f271ea995c697f75883aba484aed75), [`ff3cec9`](https://github.com/marko-js/marko/commit/ff3cec995bf344ac76f993d99eda18f9842520ff), [`fce28ac`](https://github.com/marko-js/marko/commit/fce28ac65de98cbe967c91ab08f71b6717bc920b), [`f52e0bd`](https://github.com/marko-js/marko/commit/f52e0bd14e88f1b1a99473885bca110ff5041224), [`23aed68`](https://github.com/marko-js/marko/commit/23aed68c08be9924e51cb9b22cf657638fa468e6), [`81b2751`](https://github.com/marko-js/marko/commit/81b27514ad7ab986a2e5bef1dc977d903f79308f), [`eab0534`](https://github.com/marko-js/marko/commit/eab0534dfdcaf8e6538154027b7c0dec68f311b8)]:
  - @marko/compiler@5.42.17

## 6.4.10

### Patch Changes

- [#4588](https://github.com/marko-js/marko/pull/4588) [`f843c14`](https://github.com/marko-js/marko/commit/f843c1419ab9fcab48469c0455c0092d4d353b37) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a rest or renamed destructured value declared inside an attribute tag under `<if>` or `<for>` never being declared in the server output, which threw a ReferenceError when the template serialized it.

- [#4601](https://github.com/marko-js/marko/pull/4601) [`f79a9b9`](https://github.com/marko-js/marko/commit/f79a9b93c8b305e2a6045d100b8f9dea4d3e9817) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a repeated `value=` attribute on a core tag (`<let>`, `<return>`, `<script>`, `<const>`, `<if>`, …), or a repeated `valueChange=` on `<let>` or `<return>`, with one error that names the tag and links its docs, in place of `Invalid duplicate value attribute.` or an error calling the attribute unsupported.

- [#4593](https://github.com/marko-js/marko/pull/4593) [`b5b57c9`](https://github.com/marko-js/marko/commit/b5b57c95db452c14de12819441890ee1198775ff) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Name the `html-script` tag when a `<script>` body fails to parse as JavaScript (such as a JSON-LD block), and link that suggestion to the `html-script` reference.

- [#4586](https://github.com/marko-js/marko/pull/4586) [`d8060f6`](https://github.com/marko-js/marko/commit/d8060f63620b0ee90a45f884a63ed30ec46fa81b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<define>` tag called with fewer arguments than it has params rendering differently in the browser: the params past the arguments are now `undefined` there too, so their defaults apply, rather than the first holding an empty input object.

- [#4583](https://github.com/marko-js/marko/pull/4583) [`60841bc`](https://github.com/marko-js/marko/commit/60841bcdc24e0452669b9745f0e82066e84440bd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update dependencies: the bundled Babel to 7.29.12, `htmljs-parser` 5.20, `@luxass/strip-json-comments` 2.0.2 and the bundled `entities` 9 in the compiler, `minimatch` 11 in `markoc`, and `magic-string` 1. `magic-string` 1 ships only ESM, so `engines.node` rises to `>=22.12.0`, the first Node 22 release that can `require()` it.

- [#4594](https://github.com/marko-js/marko/pull/4594) [`e9f7e74`](https://github.com/marko-js/marko/commit/e9f7e74ca52da0335246c47ab85d4f94077f6c28) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<script>`, `<lifecycle>`, event handler or function passed to a child that reads several values computed from one source, such as `input.items.length` and a `<const>` computed from `input.items`: on a resumed page it recomputed the `<const>` from a source the server never wrote, throwing or reading `NaN`. It now reads the values the server wrote.

- [#4585](https://github.com/marko-js/marko/pull/4585) [`ceeb985`](https://github.com/marko-js/marko/commit/ceeb98572e70975fac218935eab4c0b7e61f8cdb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a client crash when an expression reads a `<const>` both whole and through a member beside another value computed from the same source, as in `${input.list.length + list.filter(fn).length + list.length}` with `<const/list=input.list/>`.

- [#4600](https://github.com/marko-js/marko/pull/4600) [`b73626b`](https://github.com/marko-js/marko/commit/b73626b1fd863abd2d435d21f0b8de54d3067d0c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Share one precomputed `class` table between elements whose toggles produce the same markup in server output, rather than declaring a copy per element. A spread on an element named by a template literal now enables only that element's control kind: a custom element no longer pulls in every controllable, and `<input>` stays controlled when a custom tag shares its name.

- [#4599](https://github.com/marko-js/marko/pull/4599) [`88b13c4`](https://github.com/marko-js/marko/commit/88b13c483c72725d74aee0a719b84d53ce8650fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compiling a call with an `<if>` directly in its content when the called tag leads back to the calling template: a tag calling itself overflowed the stack, and a cycle through another tag could build client code that threw as it loaded.
- Updated dependencies [[`df57ab1`](https://github.com/marko-js/marko/commit/df57ab19908ee90a1be821d885ad72d11ba83823), [`60841bc`](https://github.com/marko-js/marko/commit/60841bcdc24e0452669b9745f0e82066e84440bd), [`7546ef9`](https://github.com/marko-js/marko/commit/7546ef9966afaccc90ea7c4c6526dd4df99d97b4)]:
  - @marko/compiler@5.42.16

## 6.4.9

### Patch Changes

- [#4582](https://github.com/marko-js/marko/pull/4582) [`aef305c`](https://github.com/marko-js/marko/commit/aef305c975ac7b138f916ce04a36afd7ad44365a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix "too much recursion" on resume when several async Marko 5 components rendered inside a tags template settled together and shared a branch id.

- [#4575](https://github.com/marko-js/marko/pull/4575) [`60b9944`](https://github.com/marko-js/marko/commit/60b994452008c86638a05dac253a1b17f7229b1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Insert a newly rendered branch (an `<if>` branch, a `<for>` row, a dynamic tag's content) with one DOM call instead of one per node, and move keyed `<for>` rows the same way. Rows of several nodes render faster, and the runtime is smaller.

- [#4576](https://github.com/marko-js/marko/pull/4576) [`9511d2c`](https://github.com/marko-js/marko/commit/9511d2c7da04b853451dac3b001f6058f1be9d03) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<define>` tag called with arguments it never reads, whose body is read through the param after them (`<X(n)>hi</X>` with `|a, opts|`): the client compile no longer crashes, and the server render no longer passes the body as the first argument.

- [#4561](https://github.com/marko-js/marko/pull/4561) [`8404a9d`](https://github.com/marko-js/marko/commit/8404a9deb611501249fe85b36c15f616b465aa46) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `$global` read used as one value of a class or style object (or a class array) whose other values change, which the client read as an undefined `$global` and threw on.

- [#4578](https://github.com/marko-js/marko/pull/4578) [`13a8c8f`](https://github.com/marko-js/marko/commit/13a8c8fde9089cc4443b6eef964736ea9f5e73fe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `serializedGlobals` not reaching the client on a page, or in lazy content, whose only client code is an effect (such as a `<script>` reading `$global`), which read `undefined` after resume.

- [#4574](https://github.com/marko-js/marko/pull/4574) [`f6d0fa0`](https://github.com/marko-js/marko/commit/f6d0fa090bc94fd791587e32dfc5fea64ff7b631) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a function that reads a tag variable declared below it without calling it (such as `() => later`) compiling without its scope and throwing `$scope is not defined` when called.

- [#4559](https://github.com/marko-js/marko/pull/4559) [`e13d47f`](https://github.com/marko-js/marko/commit/e13d47f3fe57fe1e6981b825ee9050dc41047024) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<const>` alias of `input` or a tag parameter (or a value destructured from one) not rendering when an event handler also reads it, and let handlers read any alias without re-attaching on every change.

- [#4571](https://github.com/marko-js/marko/pull/4571) [`b0d049c`](https://github.com/marko-js/marko/commit/b0d049c52cfc673e8bc56c7188a7bb9217d53b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop reserving a client scope slot for a `<for>` key that is only read through a `<const>` alias of it.

- [#4555](https://github.com/marko-js/marko/pull/4555) [`778b834`](https://github.com/marko-js/marko/commit/778b834da98312a14b0b6f47d388e16b496b27f0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a function resumed from inside a `<for>` (a handler passed to a tag, a `<const>` function, a `valueChange`) that reads only the loop key, such as `item.id` with `by="id"` or the index, compiling without its scope and throwing `$scope is not defined` when called.

- [#4564](https://github.com/marko-js/marko/pull/4564) [`906c516`](https://github.com/marko-js/marko/commit/906c516beb43e63106c88b3cfaf3a5bf1b99c8aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a template that imports itself (`import Self from "./self.marko"`) on the server by calling its own content, as it already does when the tag is used by its file name, instead of through its import of itself.

- [#4570](https://github.com/marko-js/marko/pull/4570) [`b966ecb`](https://github.com/marko-js/marko/commit/b966ecb8c0d413330fcbe3ad83f68057756245e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a class read from a `server` stylesheet import on the client as the `undefined` the import is there, as for any other `server` value, instead of dropping the client write depending on translation order.

- [#4557](https://github.com/marko-js/marko/pull/4557) [`70165d4`](https://github.com/marko-js/marko/commit/70165d443b4606e51530e1a72007914fb9c3084f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Pass a short literal instead of `void 0` for skipped runtime arguments in compiled output.

- [#4572](https://github.com/marko-js/marko/pull/4572) [`e9eb4b7`](https://github.com/marko-js/marko/commit/e9eb4b71ce34cd78e57598b967964c75c809c346) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<show>` when its body starts or ends with control flow (an `<if>`, a `<for>`, a nested `<show>`, or a tag whose template starts or ends with one): hiding a `<show>` the server rendered hidden could leave its body visible or also remove the content after it, and showing a body that changed while hidden, or a `<show>` that is its element's only child and the client rendered hidden, could insert stale nodes or nothing. A body the server rendered hidden now stays hidden where it is until first shown, instead of being inserted and removed again on its first update. A body that does not end in a static element no longer gets an end marker: each such template loses a `<!>`, a walk step and an argument, and each instance a cloned node and a scope slot.

- [#4565](https://github.com/marko-js/marko/pull/4565) [`57373f5`](https://github.com/marko-js/marko/commit/57373f50dd5c678c36bb8cc7edff8f5426a06899) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumed `<show>` whose body renders no node (only a `<script>` or a static `<style>`) removing the node before it when hidden.

- [#4565](https://github.com/marko-js/marko/pull/4565) [`57373f5`](https://github.com/marko-js/marko/commit/57373f50dd5c678c36bb8cc7edff8f5426a06899) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the range markers a client-rendered `<show>` does not need: a body of one element gets no start marker, and a body ending in a static element no end marker. Each such template loses a `<!>`, a walk step and an argument per marker, and each instance a cloned comment.

- [#4567](https://github.com/marko-js/marko/pull/4567) [`8512ee1`](https://github.com/marko-js/marko/commit/8512ee1da1f60dc56f6f67e4b8f18ed69dcf97bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<define>` whose body starts or ends with a placeholder of a constant value (`${"Z"}`), called beside text such as another call of itself, which merged the two texts in the client template and made the client render throw.

- [#4563](https://github.com/marko-js/marko/pull/4563) [`81f555d`](https://github.com/marko-js/marko/commit/81f555dc9ac2f8222c64021266dc20136776a50a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix text beside a `<define>` call merging with text at the edge of its body, which left the client updating or reading the wrong text node, and a placeholder that renders nothing (`${false}`) at the edge of a loop row, a branch or passed content making the client lose track of that content's first or last node.

- [#4581](https://github.com/marko-js/marko/pull/4581) [`d430524`](https://github.com/marko-js/marko/commit/d43052456f01655fbf356b615870d60874d9b47d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resumed text leading passed content, a loop row or a branch that the server wrote right after other text with no marker between them, which merged the two text nodes so a client update overwrote the text before it (`${input.label}<${input.content}/>` with content `${count}`).

- Updated dependencies [[`13830ec`](https://github.com/marko-js/marko/commit/13830ec9a16ab29384afa5f5ffb44f0ffc6e1db0)]:
  - @marko/compiler@5.42.15

## 6.4.8

### Patch Changes

- [#4551](https://github.com/marko-js/marko/pull/4551) [`65a914b`](https://github.com/marko-js/marko/commit/65a914b9e40e4dcd9b1cdc62167bec930088ae03) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the native `<selectedcontent>` tag.

- [#4544](https://github.com/marko-js/marko/pull/4544) [`29ffd37`](https://github.com/marko-js/marko/commit/29ffd375773bc80c8fc62d087c0dd7157c744249) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix content passed as a value (an attribute, a spread, a `<const>`) to a tag that may resolve to a component losing the values it reads when that component renders it again after resume.

- [#4542](https://github.com/marko-js/marko/pull/4542) [`17fdafa`](https://github.com/marko-js/marko/commit/17fdafa4b61d52130747aabb126b96d3a001e362) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<define>` called inside a dynamic tag's body losing the values it reads from outside when the component renders that body again after resume.

- [#4552](https://github.com/marko-js/marko/pull/4552) [`fba9123`](https://github.com/marko-js/marko/commit/fba91233916d3c72e62e04cb72e080778a550088) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` body rendered only by its own tags, all passing the same constant reason for a group of its params, no longer checks that group's write guard at render time: it writes always, or never, as those calls decide.

- Updated dependencies [[`65a914b`](https://github.com/marko-js/marko/commit/65a914b9e40e4dcd9b1cdc62167bec930088ae03)]:
  - @marko/compiler@5.42.14

## 6.4.7

### Patch Changes

- [#4476](https://github.com/marko-js/marko/pull/4476) [`f30aee7`](https://github.com/marko-js/marko/commit/f30aee7b570906778e6a435ad1d2bbb516f9be98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Give every parameterless arrow in the client runtime, the client code the compiler generates (lazy loaders, setup and argument getters) and the inlined reorder runtime an unused parameter, which minifies a byte smaller (`e=>` instead of `()=>`), so pages ship a few bytes less.

- [#4531](https://github.com/marko-js/marko/pull/4531) [`376775f`](https://github.com/marko-js/marko/commit/376775f53cd2f0222c0fbe467cd25ac71676bafd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A resumed `<await>` body no longer serializes a link to its owner scope: the branch marker `<await>` writes beside the body already gives resume the owner, as it does for `<if>` and `<for>`.

- [#4530](https://github.com/marko-js/marko/pull/4530) [`7f51d13`](https://github.com/marko-js/marko/commit/7f51d130167a9d9122ba31266b63ad77bbaa990a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content rendered inside an `<await>` body no longer ships for the client to create when only the await's promise could change it: a settled promise updates the body the await's owner made, and never creates it anew.

- [#4485](https://github.com/marko-js/marko/pull/4485) [`b92c3d6`](https://github.com/marko-js/marko/commit/b92c3d6fcbe00dec32f7f8b7fc8ccd4c150a46a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A branch the client creates (an `<if>` or `<for>` body, a dynamic tag, an `<await>` body) runs its setup as it is created, before the values it receives, as a template does when it mounts; a `<try>` or `@catch` body still sets up in the queue, before its values, so an error it throws reaches the right `<try>`. A new row is built whole before it is inserted, a tag's variable reaches the tags after it once they are set up, and an error thrown while an `@catch` body renders its error reaches the enclosing `<try>` instead of escaping it. A loop row that throws while rendering no longer leaves the loop unable to update, and a class component rendering content from a tags `<for>` attribute tag gets the new loop values when they change.

- [#4481](https://github.com/marko-js/marko/pull/4481) [`b612f41`](https://github.com/marko-js/marko/commit/b612f4118552588d7c3c4a81152a075e05b12da9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A client-rendered `<style>` whose placeholder reads a value from outside the control flow body that renders it keeps that declaration; it used to be dropped.

- [#4539](https://github.com/marko-js/marko/pull/4539) [`a5d21e5`](https://github.com/marko-js/marko/commit/a5d21e5fd820a43f0b4f9921e3c4e9693c2aa444) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink the client runtime's template walker and `<id>` helper.

- [#4520](https://github.com/marko-js/marko/pull/4520) [`d22a438`](https://github.com/marko-js/marko/commit/d22a438bc453fe9e92259164db8a4dd2dc7582c0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<const>` that names a template, used as a tag name inside a `<for>` or `<if>` body (`<const/type=Card/><for|i| of=items><${type}/></for>`), no longer throws `render[Signal] is not a function` when the client renders that body. The tag renders its template directly, so the `<const>` is no longer kept or serialized for it.

- [#4498](https://github.com/marko-js/marko/pull/4498) [`80e5dc5`](https://github.com/marko-js/marko/commit/80e5dc534b7ad4dbf1191b4da15073b3898dd6fc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A page whose `<define>` body reads one of the page's functions under its params (inside `<if=on>`, say) no longer throws `_resumed[registryId] is not a function` on resume when another tag on the page is interactive. The server now writes the function only where a call can change the param in the browser.

- [#4472](https://github.com/marko-js/marko/pull/4472) [`89a4443`](https://github.com/marko-js/marko/commit/89a444379d1d20deffba79efc25805e6a74cf70b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` tag variable's value, and a recursive call's, now depends on what its call passes, as a custom tag's already did, rather than on the params of the content it renders. A variable computed only from input no longer makes the page resume what reads it.

- [#4472](https://github.com/marko-js/marko/pull/4472) [`89a4443`](https://github.com/marko-js/marko/commit/89a444379d1d20deffba79efc25805e6a74cf70b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A page whose `<define>` tag variable is passed to a child tag, or read in an `<if>` or `<for>`, no longer throws `_resumed[registryId] is not a function` on resume: the variable's registration is written only when its value can change in the browser, where the page's module that registers it loads.

- [#4536](https://github.com/marko-js/marko/pull/4536) [`7b2b68e`](https://github.com/marko-js/marko/commit/7b2b68ed068bfe43a667da7afc0a08a7b9d8af08) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` whose tag variable is never referenced no longer ships its content: the server stops building and serializing what it reads, and the client stops subscribing to it.

- [#4535](https://github.com/marko-js/marko/pull/4535) [`3209e8b`](https://github.com/marko-js/marko/commit/3209e8bb9ea1a7c9a2fe562e0f51b0191d02f944) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<for>` row selector reads the row's key from its loop key slot, so the compiler no longer passes the key accessor.

- [#4529](https://github.com/marko-js/marko/pull/4529) [`c32cd08`](https://github.com/marko-js/marko/commit/c32cd0896cd3c9d1ab771ef2033a837536be5c82) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A template loaded with the `load` import attribute renders where its import is part of a module cycle, including a template that loads itself: the server reads the template it loads as it renders, not when the importing module evaluates, where a cycle may not have evaluated it yet. A tag closing such a cycle no longer references the removed import on the client.

- [#4497](https://github.com/marko-js/marko/pull/4497) [`526ac6d`](https://github.com/marko-js/marko/commit/526ac6d23ec217c953a7f5c5b3a2570629b2da04) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` that calls another `<define>` whose body reads a value of the template around them (`<define/E>${input.x}</define><define/D><E/></define><D/>`) no longer throws `Cannot read properties of undefined (reading 'ClosureScopes:…')` when it renders in the browser, or when a resumed page creates the inner call later.

- [#4534](https://github.com/marko-js/marko/pull/4534) [`0187618`](https://github.com/marko-js/marko/commit/0187618f53c42162122f9fdd6951d143dc3e8a81) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Attaching an event handler no longer checks the element before delegating its event type, since delegation already registers each type once.

- [#4491](https://github.com/marko-js/marko/pull/4491) [`6b9e9ef`](https://github.com/marko-js/marko/commit/6b9e9ef3cbbd0075f23119505fe06390202faf2b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a `__proto__` attribute as an own property of the input it builds, and keep integer keys too large for a number as strings.

- [#4533](https://github.com/marko-js/marko/pull/4533) [`9c3ad57`](https://github.com/marko-js/marko/commit/9c3ad572c10dcb03cae0d358dfa5dfae8ca7bd3d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Server runtime error messages are no longer shipped in production builds.

- [#4540](https://github.com/marko-js/marko/pull/4540) [`f191277`](https://github.com/marko-js/marko/commit/f1912770800b626dc2a4321b6cdfb00afe204225) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reuse a signal directly for a setup that only forwards to it, instead of wrapping it in another function.

- [#4537](https://github.com/marko-js/marko/pull/4537) [`468ce62`](https://github.com/marko-js/marko/commit/468ce62c56acade5f28e37ae7fedac389b938eee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reading `$signal` in a server render reports through a debug-only runtime helper, so production server output no longer carries its error message.

- [#4499](https://github.com/marko-js/marko/pull/4499) [`b223f05`](https://github.com/marko-js/marko/commit/b223f0598a89e3311dd4d60a3762d5e1d2ea6c1b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A page that passes a child tag's returned function to another tag, or whose child reads the function it returns in a `<script>`, no longer throws `_resumed[registryId] is not a function` on resume. The page links the tag variable's registration only when its value can change in the browser, where the page's module that registers it loads.

- [#4521](https://github.com/marko-js/marko/pull/4521) [`5e6feb8`](https://github.com/marko-js/marko/commit/5e6feb83567be2867a36f6a2dd6223affd87233d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a Tags page whose only client work is a Class API component that hydrates itself losing the input and body it passes that component: the page now initializes the Tags runtime, which resumes them.

- [#4538](https://github.com/marko-js/marko/pull/4538) [`1ab43ec`](https://github.com/marko-js/marko/commit/1ab43ecd455bf99e36a11a7785c4c2458e98e922) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop an unused field from the inline walker runtime, saving four bytes of HTML per interactive page.

- Updated dependencies [[`5e8b7d8`](https://github.com/marko-js/marko/commit/5e8b7d8f71830b83fc28fd88f8b4fb3d4403eeb4), [`134baa7`](https://github.com/marko-js/marko/commit/134baa7a11d5c885dc2b226e3c0211ee1622705a)]:
  - @marko/compiler@5.42.13

## 6.4.6

### Patch Changes

- [#4460](https://github.com/marko-js/marko/pull/4460) [`076fd9a`](https://github.com/marko-js/marko/commit/076fd9ad56e5dfcfcc85d63f4a044050275845f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reject a rest parameter on `<await>`, which only takes its resolved value.

- [#4460](https://github.com/marko-js/marko/pull/4460) [`076fd9a`](https://github.com/marko-js/marko/commit/076fd9ad56e5dfcfcc85d63f4a044050275845f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Word core tag attribute, body and tag variable errors the same way.

- [#4469](https://github.com/marko-js/marko/pull/4469) [`825188a`](https://github.com/marko-js/marko/commit/825188a99605e58ff5c4fefe9b235dba4e85877a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` whose body renders its own template no longer throws "Cannot access '$walks' before initialization" when the module loads. A `<define>` that renders itself, or its template, outside a branch is now a compile error instead of a module that throws or a compiler stack overflow.

- [#4458](https://github.com/marko-js/marko/pull/4458) [`dfef2b8`](https://github.com/marko-js/marko/commit/dfef2b8e51fb99e78e0d7a120e80950c42dd4bca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a `<for>` whose `by` returns `NaN` as an invalid key in dev builds.

- [#4464](https://github.com/marko-js/marko/pull/4464) [`2e4cdb6`](https://github.com/marko-js/marko/commit/2e4cdb6a93f450eef9cbbaf723d6bc0c7a213812) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix client code that read a property of a property of a `<for>` loop key through an alias, such as `${k.constructor.name}` after `<const/k=key/>`: it read a scope value that does not exist and threw.

- [#4447](https://github.com/marko-js/marko/pull/4447) [`f59b77c`](https://github.com/marko-js/marko/commit/f59b77c8783d015c5968bf6173a87e77f6ca7bb7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render server loop rows and `<try>` bodies with fewer allocations.

- [#4464](https://github.com/marko-js/marko/pull/4464) [`2e4cdb6`](https://github.com/marko-js/marko/commit/2e4cdb6a93f450eef9cbbaf723d6bc0c7a213812) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Link the `<script>` tag's editor autocomplete to its current docs page.

- [#4466](https://github.com/marko-js/marko/pull/4466) [`d3439e9`](https://github.com/marko-js/marko/commit/d3439e915d77592b5935558e0cc067238c3e84ce) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write the server's deferred and queued serializer calls through one emitter with fewer allocations, and drop needless bytes from the payload: `new Set`/`new Map` for a collection whose members all defer, and no parentheses around a queued call's object unless its write assigns it.

- Updated dependencies [[`c4b375a`](https://github.com/marko-js/marko/commit/c4b375aa5bba1b184797a362744f116630efda47)]:
  - @marko/compiler@5.42.12

## 6.4.5

### Patch Changes

- [#4446](https://github.com/marko-js/marko/pull/4446) [`d7ce62a`](https://github.com/marko-js/marko/commit/d7ce62a8e7abd326172fd43f8290742a4080d524) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the assets of a lazily imported template out of a server only page's entry; its load entry brings them.

## 6.4.4

### Patch Changes

- [#4423](https://github.com/marko-js/marko/pull/4423) [`e126a4e`](https://github.com/marko-js/marko/commit/e126a4eff6e5c6181cfde196fa37f272a3683111) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop adding a template to the page's client bundle only because it registers a function the server writes while its input changes. The caller changing that input already bundles it, so a page whose input never changes on the client no longer ships it.

- [#4437](https://github.com/marko-js/marko/pull/4437) [`52d280b`](https://github.com/marko-js/marko/commit/52d280bbea6536efc5c46cebae1cbf719d37212d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Type `class=` and `style=` values to accept `0`, which the runtime already skips like any falsy value, so `class=["a", count && "has-items"]`, `style=[count && { color: "red" }]` and `class={ active: count }` type-check when `count` is a number.

- [#4426](https://github.com/marko-js/marko/pull/4426) [`23a9b8c`](https://github.com/marko-js/marko/commit/23a9b8c2aad8cf0f7c5f39fd252e994aa9dd2d51) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A form reset now also updates the bound value of a controlled field that was rendered outside the document (such as inside a hidden `<show>`) and joined the form later, and a `reset` event dispatched from an element that is not a form no longer throws.

- [#4435](https://github.com/marko-js/marko/pull/4435) [`330986a`](https://github.com/marko-js/marko/commit/330986a264f3fb8a268ca85f79971af801a76bd9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an embedded render (`$global.renderId`) throwing on the client when a `<try>` body streams behind its `@placeholder`: the render was treated as removed while its body was held back, so the next streamed chunk found no runtime.

- [#4428](https://github.com/marko-js/marko/pull/4428) [`880e4aa`](https://github.com/marko-js/marko/commit/880e4aa81607828400d9e928ede721254d3ca7ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape `</script`, `<script` and `<!--` in server-rendered `<html-script>` text as `\u003C`, so JSON script types (`application/ld+json`, `importmap`, `speculationrules`) whose data contains them stay valid JSON.

- [#4434](https://github.com/marko-js/marko/pull/4434) [`f97eb7f`](https://github.com/marko-js/marko/commit/f97eb7f4038638f87ec7a870e307903cda4b76f3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Server output now creates one subscriber set for a content body that several sibling branches hoist tag variables through, instead of one per branch, all but the last of which were never written.

- [#4423](https://github.com/marko-js/marko/pull/4423) [`e126a4e`](https://github.com/marko-js/marko/commit/e126a4eff6e5c6181cfde196fa37f272a3683111) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep an imported template in the client bundle when the server writes it to the resume data, as a `<let>` or `<const>` holding it, an attribute a child stores, or a tag variable a child returns it as. A resumed page no longer removes the content of a dynamic tag rendering such a template when it updates.

- [#4422](https://github.com/marko-js/marko/pull/4422) [`6500318`](https://github.com/marko-js/marko/commit/6500318c25730d98620c45c6ddf19d483e707d6c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag variable on a lazily loaded tag is now a compile error, and a debug build throws when a dynamic tag with a tag variable renders a lazily loaded template. Such a variable was `undefined` when rendered on the server, and a function it held could not resume.

- [#4429](https://github.com/marko-js/marko/pull/4429) [`366c03e`](https://github.com/marko-js/marko/commit/366c03ee312a561e8fb9036400223158b3a5e0ca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In development, report a controlled `<select multiple>` whose bound value holds any value without a matching `<option>`, not only one where none match. A bound select or checkbox group value holds only values a rendered option or checkbox has, since resume rebuilds it from the page.

- [#4425](https://github.com/marko-js/marko/pull/4425) [`664e12b`](https://github.com/marko-js/marko/commit/664e12b2ca354f92284bc545f05ba20bcba2449d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume a template imported with `load` when the server writes it to the resume data, such as a `<let>` holding it. The server no longer fails to serialize it, and an optimized page no longer removes the content of a dynamic tag rendering it when it updates.

- [#4420](https://github.com/marko-js/marko/pull/4420) [`5330ad4`](https://github.com/marko-js/marko/commit/5330ad4c24ff780eebb9df874ece5683e3ff6496) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag variable on a custom tag without a `<return>` is now a compile error, and a debug build throws when a dynamic tag with a tag variable renders content without one. A dynamic tag whose name is falsy now leaves its tag variable `undefined` in the browser, as on the server, including on its first render, instead of keeping the previous tag's value, and no longer takes its body's `<return>`.

- [#4436](https://github.com/marko-js/marko/pull/4436) [`74c5df2`](https://github.com/marko-js/marko/commit/74c5df2331c41e3d39feea232fe0c1b11bc269a0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write the HTML that lazy asset scripts insert (a lazy module's stylesheets copied into the head, a load trigger's module scripts) as a template literal instead of a double-quoted string, so its attribute quotes no longer need escaping and the page is a few bytes smaller per asset.

- Updated dependencies [[`5f2dbee`](https://github.com/marko-js/marko/commit/5f2dbee729b310ef550c8e145478b8c76cca5989), [`a163005`](https://github.com/marko-js/marko/commit/a163005bfbcc5efee947e11c0ed70f0d8add9f81)]:
  - @marko/compiler@5.42.11

## 6.4.3

### Patch Changes

- [#4416](https://github.com/marko-js/marko/pull/4416) [`e8199de`](https://github.com/marko-js/marko/commit/e8199de3ca2493d331a26ddd82eba42d671a0987) Thanks [@HenriqueLimas](https://github.com/HenriqueLimas)! - Type `autocorrect` as a global HTML attribute so `<input>`, `<form>` and `contenteditable` elements accept it, not only `<textarea>`.

- [#4417](https://github.com/marko-js/marko/pull/4417) [`a4d036e`](https://github.com/marko-js/marko/commit/a4d036e2bb881ea40fcbeba81c5973f9a750dd41) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a stale value when one update changes a lazy tag's variable, returned from a tag nested in it, and another value read with it: the expression reading both now shows the latest of each, rendering once.

- [#4411](https://github.com/marko-js/marko/pull/4411) [`0e8dee0`](https://github.com/marko-js/marko/commit/0e8dee0d9b133a302325ca73557a509911088d38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume content that streams into an `<await>` within a branch of a reordered `<try>` body, such as one under an `<if>`, inside that branch instead of the `<try>`'s, so removing the branch also stops its effects.

- [#4419](https://github.com/marko-js/marko/pull/4419) [`37c47bf`](https://github.com/marko-js/marko/commit/37c47bf9521d5a83632fb3b61bd1eeab257fb066) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a dynamic tag's variable not updating after resume when the child's own scope had nothing else to send, such as a child whose `<return>` reads a `<let>` it never renders: the child's `<return>` now reaches the parent's variable.

- [#4414](https://github.com/marko-js/marko/pull/4414) [`4dbdf99`](https://github.com/marko-js/marko/commit/4dbdf991250f8d59076ef24c15f140b10b27fa98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a crash after resume when a dynamic tag or a native tag's `content` switches between content an attribute tag `<for>` created, such as tabs. The switch now updates the content in place, as it already did in a client render.

- [#4418](https://github.com/marko-js/marko/pull/4418) [`55fe102`](https://github.com/marko-js/marko/commit/55fe102f07820638da85ef71bf85c6e3ff6da8a8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error for a tag variable on a Marko 5 (class API) tag, which cannot `<return>` a value: the server rendered its readers with `undefined` while the browser never rendered them.

- [#4415](https://github.com/marko-js/marko/pull/4415) [`b4ef4ec`](https://github.com/marko-js/marko/commit/b4ef4ec16c6b3c7a6040bb57a3fb560ed7405851) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix stale values when one update changes a tag variable and another value read with it. A dynamic tag's child, a child nested inside it, a remounted child, and a `<const>` derived from a child's variable now update every expression that reads them in the same update, rendering each once. Also fix `<for>` rows that kept a stale value after a row was prepended, and a `<for>` row reading a value derived from a tag variable outside the loop dropping its own update in production builds.

## 6.4.2

### Patch Changes

- [#4401](https://github.com/marko-js/marko/pull/4401) [`9411bbe`](https://github.com/marko-js/marko/commit/9411bbed5198f9b13460428993bbf29f392bae50) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Call the change handler when assigning a name destructured from a property another destructure also declares, such as `b` in `<const/{ a }=input>` beside `<const/{ a: b }=input>`. The second name is read as the first, so assigning it now assigns the first, where it used to compile to a value that went nowhere. A property destructured by a string key, such as `"my-key"`, also no longer produces an invalid server destructure for its change handler.

- [#4406](https://github.com/marko-js/marko/pull/4406) [`9d7a771`](https://github.com/marko-js/marko/commit/9d7a771898d4f94e1af44566771d83d318d4bfc2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write the assets a lazily loaded tag needs where nothing removes them. Those found before the page's `<head>` renders go in it, or ahead of the first flush on a page without one, so a lazily loaded layout's assets no longer precede its doctype. After that they're written where the tag renders, and when that content may be removed (by a `@catch`, by the body replacing a `@placeholder`, or by client control flow), its stylesheets are also copied into the `<head>` so the tag stays styled when it renders again. A tag whose assets or load trigger a `@catch` dropped writes them again. Assets used to be written all at once where the first lazy tag rendered, so a `@catch` replacing that content could drop the page's entry script, and the stylesheets, modules and load triggers other instances of the tag needed. A load trigger now inserts its module into the `<head>`.

- [#4400](https://github.com/marko-js/marko/pull/4400) [`6bba1bc`](https://github.com/marko-js/marko/commit/6bba1bc31bfb8edb987203acd680ea4e9acd423a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Leave nothing of a caught `<try>` body live after the page resumes. Sections the body rendered before its `@catch` fired no longer stay subscribed to closures, which threw on the client once the closure changed. A `@catch` that renders after its `<try>` already streamed is no longer treated as a `<try>` itself, so an error thrown in it reaches the enclosing `@catch` instead of re-rendering the same `@catch`.

- [#4402](https://github.com/marko-js/marko/pull/4402) [`b6486e9`](https://github.com/marko-js/marko/commit/b6486e9aa5631de5d27f32f98bc902f456f137d3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix Tags API `<try>` content rendered with Class API components on the server. Tags API content inside a Class API component now stops rendering when a `<try>` around it catches, at any depth and even when it was still awaiting, instead of sending its data and effects for content that never arrived, and its effects wait for in-order content still streaming and drop with a `@catch`, like any content around them. A Class API component's init code no longer takes the page's out-of-order content with it, which lost a `@catch` sent after its body streamed and ran its effects early. On a Class API page, a Tags API `@catch` that waits on content of its own now shows, streamed after the markers it replaces even while a pending Class API `<await>` holds them back.

- [#4410](https://github.com/marko-js/marko/pull/4410) [`7756061`](https://github.com/marko-js/marko/commit/77560613d1f1c2052ca3feae79e76d22b28effa8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write a Class API lazy tag's assets through the Tags API writer when it renders within Tags content. It used to write every pending asset inline, the page's entry script included, so a Tags `@catch` that replaced that content left the page unable to hydrate, and the lazy module could be lost for other instances of the tag.

- [#4405](https://github.com/marko-js/marko/pull/4405) [`bbd3f8c`](https://github.com/marko-js/marko/commit/bbd3f8ced74d580f3031947ccf1016d25a8a14d6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A toggled class may not repeat a name the rest of its `class` value writes: `class=["a", { a: on }]` is now a compile error, and a stylesheet module read that repeats one only while rendering throws in development. In exchange the client toggles single classes instead of rewriting the attribute: `class=["a", on && "b"]` and computed keys such as `{ [KEY]: on }` now toggle `b`, keeping `a` in the template.

- [#4395](https://github.com/marko-js/marko/pull/4395) [`2166e2a`](https://github.com/marko-js/marko/commit/2166e2a51a368b5420b55d2872077ebe1deecb98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the effects of content streamed before a `<try>` when its `@catch` replaces a body that was still streaming, including lazily loaded content and content a `@placeholder` swapped in meanwhile. The caught body's own effects, lazy content and placeholders still drop, and so now do those of a caught `<try>` inside content streamed out of order. Effects written by the page before lazily loaded content that holds the stream now run with the page, instead of waiting for that content's module. Held effects of lazily loaded content now run in stream order.

- [#4408](https://github.com/marko-js/marko/pull/4408) [`98e6b85`](https://github.com/marko-js/marko/commit/98e6b85bbfcb0273e59ef41e362e822a6bde1fd0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a `<try>`'s `@placeholder` until a lazily loaded tag in its body has inserted when the tag's module was already loaded, for example by the same tag in the placeholder, but its input was not. The body used to swap in before the tag's content, running its effects early. A lazily loaded tag also no longer throws `NotFoundError` on the client when its input lands after the `<try>` around it moved its content to show or dismiss the placeholder.

- [#4409](https://github.com/marko-js/marko/pull/4409) [`b78fd9c`](https://github.com/marko-js/marko/commit/b78fd9ca5506f9c471e21103fb3b7c4c86aa8d74) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve a lazily loaded tag's assets through the asset runtime its importing template passes, instead of one only a page entry of the same API sets. A Class API lazy tag no longer throws `assetFlush is not a function` on a Tags API page, and a Tags API lazy tag no longer renders nothing on a Class API page.

- [#4403](https://github.com/marko-js/marko/pull/4403) [`7f17150`](https://github.com/marko-js/marko/commit/7f17150c5f54da83c82d366e93301ccca12e557b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `Unable to serialize a value shared between independently lazy loaded content` when a `@placeholder` shares a value with a lazily loaded tag in it or before it. The placeholder's data now serializes first, and the lazy tag reads the value back from it.

- [#4396](https://github.com/marko-js/marko/pull/4396) [`7a7c6ac`](https://github.com/marko-js/marko/commit/7a7c6ac5450daffe9c96ea656c53dc927e4b62e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Read a tag variable's property from its object once any code assigns that property in place, such as `live.open = true` or `box.count++`. Reads used to go through a copy of the property taken when the variable itself last changed, so a handler, `<lifecycle>` listener or `<script>` reading it after another one assigned it saw the old value. This includes a name destructured from the variable, such as `open` in `<const/{ open }=live>`, and properties assigned deeper in, such as `live.nested.depth = 2`.

- [#4404](https://github.com/marko-js/marko/pull/4404) [`eeabb88`](https://github.com/marko-js/marko/commit/eeabb8816c2bac87aefc793ce07aa670845bb6f1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let a `<define>` that calls itself, or a template that renders itself, pass its input per prop once its body is analyzed. A whole read of the input that nothing ends up using, such as an unread `<const/all=input>`, used to make the inner call build and pass one object through an extra intersection.

- [#4396](https://github.com/marko-js/marko/pull/4396) [`7a7c6ac`](https://github.com/marko-js/marko/commit/7a7c6ac5450daffe9c96ea656c53dc927e4b62e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when code assigns a rest element, such as `rest` in `<const/{ ...rest }=input.obj>` or `args` in `<for|...args| of=list>`. A rest has no change handler to receive a new value, so the assignment used to compile into one that did nothing. Assigning a member of a rest taken beside other names, such as `rest.b = 5` with `<const/{ a, ...rest }=input.obj>`, is also an error: that rest is a copy rebuilt whenever its source changes, so later reads never saw the assignment.

- [#4398](https://github.com/marko-js/marko/pull/4398) [`0e118c3`](https://github.com/marko-js/marko/commit/0e118c3ce592bf9c3109c0275ff7b315743f6e18) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when module level code, a `static`, `server`, `client` or `export` statement, references a name that exists only while the template renders: a tag variable or parameter, `input`, `$global` or `$signal`. Such code runs once as the template loads, so `export { count }` for a `<let/count>`, or a static function reading or assigning it, used to compile and then fail when the module loaded or the function ran.

- [#4407](https://github.com/marko-js/marko/pull/4407) [`10b2e75`](https://github.com/marko-js/marko/commit/10b2e75a1d9e97705aa3c7bfb375baafcddfca10) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume a `@catch` that streams after its `<try>`'s body inside the `<try>`'s branch, so removing the content around the `<try>` also stops the catch's effects and closures. It used to stream under an id the client could not tie to any branch, leaving the removed catch running. Content streamed after a `@placeholder` body's reorder is also no longer adopted into its `<try>` when the page's client script runs late, which froze the page once the `<try>` was removed.

- [#4405](https://github.com/marko-js/marko/pull/4405) [`bbd3f8c`](https://github.com/marko-js/marko/commit/bbd3f8ced74d580f3031947ccf1016d25a8a14d6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a `class` built from stylesheet module reads (CSS modules, vanilla-extract `.css.ts`, or a `<style/styles>` block) like a literal class. The client template holds it and toggles such as `[styles.a, active && styles.b]` or `{ [styles.b]: active }` update only that class; the server computes each combination's markup once as the module loads instead of on every render.

- [#4399](https://github.com/marko-js/marko/pull/4399) [`f9d4412`](https://github.com/marko-js/marko/commit/f9d44124985fa93b387ef4c5a6d0c1d61bdad2d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Build a new array for a whole-array rest such as `<const/[...chars]=text>`, as destructuring does, instead of reading it as the value it rests. A string or other iterable source used to be read directly, so `chars.join("-")` threw in the browser, and on the server when the rest was read in another section.

## 6.4.1

### Patch Changes

- [#4378](https://github.com/marko-js/marko/pull/4378) [`79b3092`](https://github.com/marko-js/marko/commit/79b309213ea2aaa6f9b80fe2d2ce0affc4febf74) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a handler inside an `<if>` or `<for>` throwing after resume when the branch's condition reads state assigned only by code that never runs in the browser. Such a branch's owner is now resumed from the payload, since the branch's own runtime is not in the page's bundle to link it by its marker.

- [#4391](https://github.com/marko-js/marko/pull/4391) [`96848cc`](https://github.com/marko-js/marko/commit/96848ccfe1746df9a9e7d1db81079692ba92efbe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stream a `<try>`'s `@catch` in its body's place, so it shows without JavaScript. When none of the body has streamed yet, the `@catch` takes its place outright. Once part of the body has streamed, the `@catch` follows it and an empty reorder removes that part. A `@catch` with an `<await>` of its own still streams out of order, so nothing after it waits. A `<try>` whose body settles before the stream reaches it no longer writes reorder markers, and a `@catch` that throws partway no longer streams its partial content.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop a `<const/b=a>` that nothing reads, together with an `a` only it read, instead of keeping both in the server output.

- [#4367](https://github.com/marko-js/marko/pull/4367) [`8775e27`](https://github.com/marko-js/marko/commit/8775e270210ccca21813f66a5c525790823955ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume each `<if>`, `<for>` and `<show>` by its own condition. One whose condition reads only input no longer resumes as though it could change in the browser just because another tag of the same kind in the same content has a condition that reads state.

- [#4366](https://github.com/marko-js/marko/pull/4366) [`70a0594`](https://github.com/marko-js/marko/commit/70a0594fe2b79d9179fa38edfada524a32f8f7c3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<define>` or template that renders itself throwing after the page resumes when its input is read whole somewhere pruning removes, such as an unread `<const/all=input/>`.

- [#4355](https://github.com/marko-js/marko/pull/4355) [`28705bd`](https://github.com/marko-js/marko/commit/28705bdd411e32ce2e42018c31eb381e97600bb9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report in development when a resumed unescaped placeholder (`$!{}`) rendered HTML that is not a balanced fragment, such as a truncated excerpt with an unclosed tag, since updating it would remove the wrong nodes.

- [#4355](https://github.com/marko-js/marko/pull/4355) [`28705bd`](https://github.com/marko-js/marko/commit/28705bdd411e32ce2e42018c31eb381e97600bb9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop re-parsing an unescaped placeholder's (`$!{}`) markup when it updates to equal markup, which lost focus, `<details>` state and element identity inside it, including on the first update after the page resumes.

- [#4388](https://github.com/marko-js/marko/pull/4388) [`d290dd8`](https://github.com/marko-js/marko/commit/d290dd8c1a1838cfee521546034cf4c42a225179) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Speed up streaming pages with many `<try>` tags or many out-of-order `@placeholder` parts still waiting. Each `<try>` no longer creates an `AbortController` or adds an abort listener to the one around it, and parts waiting in a reorder no longer get rechecked on every flush. Content that a caught `<try>` body's `<await>` rendered no longer streams.

- [#4370](https://github.com/marko-js/marko/pull/4370) [`8706358`](https://github.com/marko-js/marko/commit/87063588b630d5e7b295a3449acf17609a551738) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop rejecting a `<for>` whose `by=` names a loop param at compile time, a check that also rejected an outer binding sharing a param's name. Keying by a param now fails at render, since `by=` is evaluated before the loop runs.

- [#4367](https://github.com/marko-js/marko/pull/4367) [`8775e27`](https://github.com/marko-js/marko/commit/8775e270210ccca21813f66a5c525790823955ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume functions written in a `<for>` loop's items, such as `<for|fn| of=[() => 1]>` or `of=[{ f: () => n++ }]`, when the loop's content keeps one for the browser. They were never registered, so the page could not serialize them. A function reaching the items through a call (`of=[fn].concat(list)`) is still not registered.

- [#4387](https://github.com/marko-js/marko/pull/4387) [`67a4665`](https://github.com/marko-js/marko/commit/67a4665d043b1130a5718f662412334630f0be62) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compile crashes when a tag variable declared in one branch, such as an `<if>`, is read from content inside another branch, such as its `<else>`, and when a hoisted tag variable is the value of a `<const>` or is spread onto a tag. A read only goes through a closure when JavaScript's scoping would allow it; any other read of a tag variable, including one above its declaration, goes through the hoisted variable alone, without an unused closure. A hoisted read also keeps the owner scopes only up to the section its getter is in, so fewer scopes serialize their owner.

- [#4393](https://github.com/marko-js/marko/pull/4393) [`d6f7051`](https://github.com/marko-js/marko/commit/d6f7051c11a2d34d3288d4a954243206e95d11bc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a tag variable hoisted out of one branch of an `<if>`/`<else>` chain reading the other branch when its own is not rendered. Calling it returned whatever the rendered branch held in the same place, such as one of its elements in an optimized build, and iterating it yielded that value; it now returns `undefined` and yields nothing.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop resuming every section around a tag variable that is read before its declaration in the same content (each enclosing `<if>`, `<for>`, `<await>`, `<try>` and tag body), as though the read came from outside them.

- [#4383](https://github.com/marko-js/marko/pull/4383) [`f8c44b4`](https://github.com/marko-js/marko/commit/f8c44b4b3b233d39d4b40535c2f7ae29cdecbea3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop the server output from declaring a `<const>` that aliases another value, or the parts destructured from one: each read is written as what it reads. A pattern holding a rest is still declared as written, since the rest needs it. In the browser output, an expression that reads both a value and its properties keeps its own optional chaining, rather than guarding only the first property.

- [#4385](https://github.com/marko-js/marko/pull/4385) [`2e71ddc`](https://github.com/marko-js/marko/commit/2e71ddc34d66818e5f1e058da7644239791c1035) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `$global` and `$signal` inside `<html-comment>`. A `$global` read there threw `$global is not defined` during the server render, and `$signal` crashed the client compile instead of giving the comment's expression its own abort signal.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop an `<id>` whose variable nothing reads instead of minting an id for it.

- [#4356](https://github.com/marko-js/marko/pull/4356) [`6a048d5`](https://github.com/marko-js/marko/commit/6a048d53d481c9aa7c3c19c2c80bc3506a13277f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep values reachable when later resume data reuses them. A value first sent with the loop values or closures of content passed to a dynamic tag no longer throws on the server (leaving the stream open) when a later flush reuses it, and a value the main stream sent stays reachable from the main stream after a lazily loaded tag's data reuses it, instead of aborting debug renders and being dropped from optimized ones. Content passed to a dynamic tag that reads closures from more than one owner now always links those owners, so it no longer throws on resume when an owner's scope data arrives after it.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop a controlled `<let>` (one with a `valueChange`) that nothing reads or assigns in emitted code, as an uncontrolled one already is, instead of shipping its signals and its change handler. Its impure values still run, in both outputs, with what they read.

- [#4366](https://github.com/marko-js/marko/pull/4366) [`70a0594`](https://github.com/marko-js/marko/commit/70a0594fe2b79d9179fa38edfada524a32f8f7c3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop shipping an empty setup call for a controllable element whose value and change handler come before a spread (`<select value=x valueChange=y ...attrs>`), and for an `<html-script>` or `<html-style>` whose spread writes its nonce.

- [#4382](https://github.com/marko-js/marko/pull/4382) [`0ef1dd1`](https://github.com/marko-js/marko/commit/0ef1dd11dd511e44f1e575b2a4d7b51c6b99955d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop guarding reads that can never be nullish with optional chaining in the browser output: a value destructured only through a nested pattern, such as `<const/{ a: { b } }=obj/>`, since destructuring already throws when it is nullish, and a tag's params, which are always an array.

- [#4384](https://github.com/marko-js/marko/pull/4384) [`3a6135e`](https://github.com/marko-js/marko/commit/3a6135e2829399165d4927c1bf02e6de1fcb19a0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An `<if>`, `<for>` or `<show>` whose only siblings are components that render nothing is addressed by its element, without a marker of its own, as it already was beside a `<let>` or the rest of an `<if>` chain.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let an `<if>`, `<for>` or `<show>` use its parent element as its marker when its only siblings render nothing (such as `<let>`, `<const>`, `<script>` or a scriptlet), as it already did when it was the only child.

- [#4390](https://github.com/marko-js/marko/pull/4390) [`c3b0ff7`](https://github.com/marko-js/marko/commit/c3b0ff7f79c31fadf84ade73fce08e95f64c9444) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `@placeholder` that throws while the page streams. The stream no longer ends early, an outer `@placeholder` no longer stays on the page forever, the server no longer crashes with `Cannot read properties of null (reading 'next')`, and the effects of the `<try>` body it replaces no longer run. A `@placeholder` inside a caught `<try>` body no longer renders.

- [#4392](https://github.com/marko-js/marko/pull/4392) [`05b1590`](https://github.com/marko-js/marko/commit/05b1590a940bebff6d11dcd24e8897337c3c65a8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when code assigns a variable that comes from array destructuring, such as `x` in `<const/[x]=input.list>` or `key` in `<for|[key, value]| of=entries>`. An array has no change handler to receive the new value, so this used to compile into a server render that threw a `ReferenceError` and a client handler that threw when called. Assigning a variable destructured from an object, including an object inside an array, still calls that object's change handler.

- [#4377](https://github.com/marko-js/marko/pull/4377) [`af210b3`](https://github.com/marko-js/marko/commit/af210b3f451ff393ca5fe1f18145e208640a34db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix client rendering of a branch holding a Class API tag defined only by a `renderer`: the tag now keeps its marker, so the nodes after it are found where the walk stores them.

- [#4359](https://github.com/marko-js/marko/pull/4359) [`77a91db`](https://github.com/marko-js/marko/commit/77a91db28f30d71e8fe9469b6c8c7e935ce80302) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<try>`'s `@placeholder` staying on the page forever when a nested `<try>` streamed in its body: a nested `@placeholder` before the body's first `<await>`, a nested `@catch` that fired while earlier content held the stream, or a nested `@placeholder` that throws, which now shows the outer `@catch`. The inline reorder runtime is also smaller.

- [#4353](https://github.com/marko-js/marko/pull/4353) [`536a056`](https://github.com/marko-js/marko/commit/536a0564945da4dba22f93005c54118a6eb82c05) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumed page running one `<script>` twice and never running another, or leaving content un-updated, when nested content reads a variable from an outer section that has the same name as one of its own.

- [#4386](https://github.com/marko-js/marko/pull/4386) [`c8dbc4f`](https://github.com/marko-js/marko/commit/c8dbc4f297d06f6b32fc1d581e7def9d286e1c70) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `ReferenceError` on the server when a `<define>` tag that is only ever rendered directly (`<Foo/>`), or never used, has attributes reading a variable nothing else reads. The server no longer evaluates those attributes, matching the browser, so an attribute with a side effect no longer runs only on the server.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Apply a native spread of an alias of a `<const>` alias, such as `<const/o=input.attrs/><const/p=o/><div ...p/>`, on the client. It read a value its source never stored, so the attributes were missing after a client render.

- [#4376](https://github.com/marko-js/marko/pull/4376) [`067f904`](https://github.com/marko-js/marko/commit/067f904a977a79029ab8e9a228faded9be5291db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In development, reading a custom tag's variable in its own body before the tag's `<return>` now throws "Cannot access before initialization" in the browser even when the read shares an expression with other values (such as `${x + y}`), instead of silently reading `undefined`. A `<define>` tag's variable read in its own body (such as a recursive `<${0 || Foo}/>`) no longer throws that error in the browser, since its value never comes from a `<return>`.

- [#4374](https://github.com/marko-js/marko/pull/4374) [`33b61a7`](https://github.com/marko-js/marko/commit/33b61a7d73fbc114033c08954f0f030e12cd0b71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop looking up an element or `<html-comment>` on the client when nothing reads its tag variable, and write an unread `<html-comment/c>` without the space a resumed one needs.

- [#4389](https://github.com/marko-js/marko/pull/4389) [`2906a96`](https://github.com/marko-js/marko/commit/2906a9634b3dc7bb5b62c67e5ac7dcd9ea75087e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop rendering a `<try>` body past an error thrown in lazily loaded content, or in a nested `<try>` without a `@catch`. The rest of the body no longer streams next to the `@catch`, and the render no longer fails with `Invalid value used as weak map key` or stalls without ever showing the `@catch`.

- [#4355](https://github.com/marko-js/marko/pull/4355) [`28705bd`](https://github.com/marko-js/marko/commit/28705bdd411e32ce2e42018c31eb381e97600bb9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of null (reading 'namespaceURI')` error when a `<for>` body is only an unescaped placeholder of a loop parameter (`<for|html| of=list>$!{html}</for>`). It threw on the first client render, and after resume whenever a row was added.

- [#4366](https://github.com/marko-js/marko/pull/4366) [`70a0594`](https://github.com/marko-js/marko/commit/70a0594fe2b79d9179fa38edfada524a32f8f7c3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn when a native tag's `content` attribute is ignored because the tag has a body, which always renders instead.

## 6.4.0

### Minor Changes

- [#4343](https://github.com/marko-js/marko/pull/4343) [`c4a7d6c`](https://github.com/marko-js/marko/commit/c4a7d6c8ca76cb38c5d09281715781b284b8c9ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `<try>` now requires its `<@catch>` and `<@placeholder>` to be written directly inside it, once each, with only content. Placing either inside control flow such as `<if>` or `<for>`, repeating it, or giving it attributes is now a compile error that says how to fix it. A `<try>` with neither is also a compile error, since it had no effect.

### Patch Changes

- [#4346](https://github.com/marko-js/marko/pull/4346) [`961a0c1`](https://github.com/marko-js/marko/commit/961a0c1e3edcfdcb88cf5fae008a810970ac6c62) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix interactive content inside an `<await>` stopping after resume once a later sibling `<if>` or `<for>` branch is removed. The removed branch had claimed the await content as its own, aborting its `$signal` and stopping its updates.

- [#4349](https://github.com/marko-js/marko/pull/4349) [`d210293`](https://github.com/marko-js/marko/commit/d210293a84207b70c34c12ef75332140af0f05aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<try>` `@placeholder` flashing its content and then showing again on the client when an `<await>` settles and its content, or the `@catch` content its rejection renders, starts another `<await>`. The placeholder now ends only once the renders of the settling update have run, so it stays up until the nested value settles, and resolved content no longer shows before it has finished rendering.

- [#4350](https://github.com/marko-js/marko/pull/4350) [`6f4f80c`](https://github.com/marko-js/marko/commit/6f4f80c19f85eed5c7a98913d9ba7736ce1820f7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `<try>` `@placeholder` that could stay up for good. Removing content that holds a pending `<await>` now dismisses the placeholder, even when the promise never settles or settles in the same update that removes it. An `<await>` given a new value just as its previous one settles no longer throws or renders the older value.

- [#4317](https://github.com/marko-js/marko/pull/4317) [`bef2c30`](https://github.com/marko-js/marko/commit/bef2c300d4843df1c7f6af46e3117865b9117994) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize a controllable `<let>`'s `valueChange` handler in a tag whose other state resumes only for its input, so when the parent passes constant input, an assignment after resume still calls the handler.

- [`2bf2f15`](https://github.com/marko-js/marko/commit/2bf2f15cd9d2b47a21b40a91ca71bd8a8a029b39) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A template whose only client work lives in branches that read a tag variable from a sibling branch no longer fails to load with `$setup is not defined`. A `<define>` body that renders itself before its event handlers or other setup work now runs that setup in every nested call, not only the outermost one.

- [#4341](https://github.com/marko-js/marko/pull/4341) [`86c225d`](https://github.com/marko-js/marko/commit/86c225dadcd370c38abb501e9325f9fba1e03a94) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `ReferenceError` during server rendering when a custom tag receives an attribute tag, or an `<if>`/`<for>` of attribute tags, that it never reads and that reads a value nothing else uses. Attribute tags a tag never reads are now left out of both the server and browser output, as is content it never reads, whether passed as the tag's body or inside an attribute tag, so values read only there are no longer kept or serialized for it.

- [#4340](https://github.com/marko-js/marko/pull/4340) [`a18b26e`](https://github.com/marko-js/marko/commit/a18b26e5f3b5cd731d98d573209b290df7389c4a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `ReferenceError` in the browser for a dynamic tag with a body that chooses between imported templates (`<${useB ? B : A}>Hello</>`, `<${show && A}>Hello</>`): the body is now kept when only one of the templates reads `input.content` or when the name can be falsy, and left out of the browser code when nothing can render it.

- [#4322](https://github.com/marko-js/marko/pull/4322) [`9e61b54`](https://github.com/marko-js/marko/commit/9e61b5480173c949784a982860d545d39a8b125f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix client rendering crashing or updating the wrong nodes when a tag that renders no DOM (for example one with only a `<script>`) is the only child of an element or sits next to text.

- [#4330](https://github.com/marko-js/marko/pull/4330) [`f15a75f`](https://github.com/marko-js/marko/commit/f15a75f8e3b93b5337ef52ba41fc69c1ad1ac2d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run the production CommonJS runtime (`dist/html.js`, `dist/dom.js`) in strict mode. The build moved module-scope declarations above its `"use strict"` directive, so the directive was dropped.

- [#4327](https://github.com/marko-js/marko/pull/4327) [`aa69f52`](https://github.com/marko-js/marko/commit/aa69f52365b7e047a1e4a01740e1014a7f5276ac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a render's resume comments its own. An `<html-comment>` value that starts with the render's resume comment prefix (such as `M_`) is now escaped on the server, so resume no longer adopts it as a marker and writes updates into it. A page entry compiled with a `runtimeId` and rendered inside another page no longer switches the enclosing render's `runtimeId`, which left the outer page unable to resume; development builds report the nested mismatch, and also report two renders on a page whose `$global.renderId`s start one another.

- [#4342](https://github.com/marko-js/marko/pull/4342) [`e4ff095`](https://github.com/marko-js/marko/commit/e4ff095f8108152a0f3e0092cdaef0995b82a45a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the key order of a child tag's rest input, such as `...rest` from `<const/{ first, ...rest }=input/>`, the same in the browser as on the server when the parent passes attributes and attribute tags.

- [#4338](https://github.com/marko-js/marko/pull/4338) [`7fe4bad`](https://github.com/marko-js/marko/commit/7fe4bade4a32aaa67716c9491d550c363ba02cef) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix content that resumes after its owner, such as content behind a `<try>` placeholder, keeping stale server-rendered values after the page changed a value it reads while it was pending. Its catch-up render now flushes as the content arrives instead of waiting for an unrelated update, and a `<script>` it re-runs does so then rather than during that later update. A `<let>` in that content keeps its server-rendered value instead of taking the changed initial value, as a `<let>` does whenever its `value=` changes.

- [#4333](https://github.com/marko-js/marko/pull/4333) [`e1733f1`](https://github.com/marko-js/marko/commit/e1733f184cb3da49737c196653f31e4e64c08013) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of undefined (reading 'parentNode')` error in optimized builds when a lazily loaded tag (`import ... with { load }`) that renders a `<try>`, `<await>`, or other control flow is imported by a template with no client code of its own. The page entry now keeps that content's resume markers until its module loads.

- [#4350](https://github.com/marko-js/marko/pull/4350) [`6f4f80c`](https://github.com/marko-js/marko/commit/6f4f80c19f85eed5c7a98913d9ba7736ce1820f7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Register a `<lifecycle>` tag's `onDestroy` without creating an `AbortController` for it. An error thrown from `onDestroy` now escapes the update, as one thrown from `onMount` or `onUpdate` does, instead of being reported from an abort event.

- [#4317](https://github.com/marko-js/marko/pull/4317) [`bef2c30`](https://github.com/marko-js/marko/commit/bef2c300d4843df1c7f6af46e3117865b9117994) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Abort a `$signal` read in `<lifecycle>` (or another tag whose attributes update together, like a dynamic tag) when those attributes update, and report the debug warning for an unserialized `$global` key read there or in an `<if>` condition.

- [#4338](https://github.com/marko-js/marko/pull/4338) [`7fe4bad`](https://github.com/marko-js/marko/commit/7fe4bade4a32aaa67716c9491d550c363ba02cef) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a Tags API parent that re-renders a Class API child, which renders Tags API content of its own, treating the rest of that update as a fresh render: a `<let>` after the class child followed its initial value instead of keeping its own, and the resumed page threw `Cannot read properties of undefined`. That Tags API content now renders, and runs its effects, as part of the parent's update, so a change to its own state in the same update renders once.

- [#4322](https://github.com/marko-js/marko/pull/4322) [`9e61b54`](https://github.com/marko-js/marko/commit/9e61b5480173c949784a982860d545d39a8b125f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep an `<if>`, `<for>`, or other control flow tag that is the only child of `<html>`, `<head>`, or `<body>` from removing nodes it did not render (such as resume scripts or injected elements) when it updates, and from skipping the asset flush before `</head>`, which put page assets ahead of the doctype.

- [#4321](https://github.com/marko-js/marko/pull/4321) [`51f693a`](https://github.com/marko-js/marko/commit/51f693aaf89e107402c6a819cce56d9f88d7ff96) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of undefined` error after resume when a template or `<define>` that renders itself reads the tag variable of its recursive call and that returned value changes in the browser.

- [#4342](https://github.com/marko-js/marko/pull/4342) [`e4ff095`](https://github.com/marko-js/marko/commit/e4ff095f8108152a0f3e0092cdaef0995b82a45a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a child tag that reads members of a repeated attribute tag, such as `input.item.foo` with two `<@item>` tags, showing the last `<@item>` in the browser instead of the first, and a `Cannot read properties of undefined` error on the first update after resume. A later `<@item>` that nests an attribute tag in `<if>` or `<for>` no longer throws a `ReferenceError` in the browser.

- [#4334](https://github.com/marko-js/marko/pull/4334) [`2048f4b`](https://github.com/marko-js/marko/commit/2048f4baea0f013526cdd1d4d6b681ccdd48f846) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile a template edited under a warm compile cache to the same output as a cold compile. Generated names and register ids no longer keep counting from the template's previous analysis (`$template2`, `…/inc2`), so a server and client whose caches saw different edits agree on register ids.

- [#4323](https://github.com/marko-js/marko/pull/4323) [`e04b368`](https://github.com/marko-js/marko/commit/e04b36817271da16ebfc2ab934ef325614a7cc15) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix server-rendered `<for>` and `<if>` content that removed the wrong nodes after resume. A branch whose content is only a `${}` or `$!{}` placeholder now resumes as a range, so removing it no longer takes a neighboring element or text with it, or leaves part of its unescaped HTML behind. A single-element loop item that streamed in across several flushes now removes its element instead of only a resume comment.

- [#4335](https://github.com/marko-js/marko/pull/4335) [`bc8add9`](https://github.com/marko-js/marko/commit/bc8add96e9fcf5b4f86e36dc650a400d75308046) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In debug builds, report a locked `ReadableStream` sent to the browser instead of silently dropping it, and say in the unserialized `$global` read warning that serialized globals are embedded in the page, so only non-secret values belong in `serializedGlobals`.

- [#4335](https://github.com/marko-js/marko/pull/4335) [`bc8add9`](https://github.com/marko-js/marko/commit/bc8add96e9fcf5b4f86e36dc650a400d75308046) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write an error's or typed array's constructor name from the built-in the serializer matched instead of from the value itself. An own `constructor` property, such as one `Object.assign(new Error(message), JSON.parse(body))` copies from an API response, could otherwise put arbitrary code into the page's resume script.

- [#4335](https://github.com/marko-js/marko/pull/4335) [`bc8add9`](https://github.com/marko-js/marko/commit/bc8add96e9fcf5b4f86e36dc650a400d75308046) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Treat `setImmediate` and `clearImmediate` as unserializable like any other server function instead of writing them into the resume script, where browsers lack both and the whole payload threw a `ReferenceError`.

- [#4335](https://github.com/marko-js/marko/pull/4335) [`bc8add9`](https://github.com/marko-js/marko/commit/bc8add96e9fcf5b4f86e36dc650a400d75308046) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resuming a page that shares more than 909,069 values, where one of them came back as a function's name string instead of the value.

- [#4325](https://github.com/marko-js/marko/pull/4325) [`686ff03`](https://github.com/marko-js/marko/commit/686ff036a59a138adf798683eceec6185a2e7634) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Settle a server render once: aborting `$global.signal` after the render completes no longer reports an error to the finished stream, and a completed or aborted render detaches from that signal. A value that throws while serializing (such as a getter) now aborts the whole render with its error, even inside a `<try>`, instead of leaving it pending or dropping its data, and a promise serialized with lazy loaded content holds the stream open until it settles. A `@catch` that fires while the stream consumes a `@placeholder` no longer writes the output twice, and `toString` stops an asynchronous render it throws for.

- [#4339](https://github.com/marko-js/marko/pull/4339) [`c3a40b0`](https://github.com/marko-js/marko/commit/c3a40b0a9f6c243354847377f22ef5160378b066) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix server rendering of a `<select>` or `<textarea>` whose attributes come from a spread. A spread without `value` no longer selects an `<option value="">` on the server while the browser keeps its default option, and a `null` or `undefined` spread no longer throws `Cannot read properties of null`.

- [#4347](https://github.com/marko-js/marko/pull/4347) [`457da14`](https://github.com/marko-js/marko/commit/457da14446c2cb5e2f8c977496f9dda745309607) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a custom tag's variable staying `undefined` in the browser when the content holding the tag is created together with the input the tag returns, such as `<child/v x=item/>` in a `<for>` row, an `<await>` or `@catch` body, content rendered with parameters, a directly called `<define>`, or a tags template rendered by a class component. Rows a `<for>` adds after the page resumes were affected too.

- [#4348](https://github.com/marko-js/marko/pull/4348) [`c5ef2e4`](https://github.com/marko-js/marko/commit/c5ef2e42cced43887079aee3c418cfae336eff47) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<script>` and other effects inside a `<try>` whose content is waiting on an `<await>`. An update that changed only the hidden content ran its effect right away against the detached DOM and did not run it again when the content returned; it now waits for the content like any other effect there. An effect queued by several updates while the content waits now runs once when it returns, instead of once per update. Effects waiting on a `<try>` still streaming from the server, such as event handlers in content the client creates there or a server `<script>` sent before that content completes, now run when the content arrives instead of being dropped.

- [#4351](https://github.com/marko-js/marko/pull/4351) [`87a5db1`](https://github.com/marko-js/marko/commit/87a5db1918a553785836ff712b177d88e70020a0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<try>` error handling in the browser. An error thrown while rendering a `@placeholder` that the browser creates is now caught by the same `<try>`'s `@catch`, as it is on the server, instead of escaping the update.

- [#4326](https://github.com/marko-js/marko/pull/4326) [`747b079`](https://github.com/marko-js/marko/commit/747b079b78e7a9b515006ea0f9039ac684b1a883) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix server streaming around `<try>`. A promise sent to the browser from a `<try>` that had already settled could end the stream before a later `<await>` rendered, a promise in a `@placeholder` could lose its resolution when a sibling `<try>` caught, lazily loaded content flushed after its `<try>` caught could discard other lazy content's queued resume data, and lazily loaded content directly inside a `<try>` did not resume as part of its branch. A value that cannot be serialized in lazily loaded content inside a `<try>` now fails the render as it does elsewhere, instead of showing the `@catch`. `@placeholder` and async `@catch` content inside a `<select value>` now also mark their matching `<option>` as `selected`.

- [#4324](https://github.com/marko-js/marko/pull/4324) [`f69d5e6`](https://github.com/marko-js/marko/commit/f69d5e662e11d8bda7dd1127b69c43cf2614e3f8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix updates reaching the wrong node when content reads values from two different enclosing bodies, such as a tag body nested in another tag body that reads a `<let>` from each. The two values could share the key that records which update applies to that content, so changing one of them updated the node that shows the other.

- Updated dependencies [[`2048f4b`](https://github.com/marko-js/marko/commit/2048f4baea0f013526cdd1d4d6b681ccdd48f846)]:
  - @marko/compiler@5.42.10

## 6.3.56

### Patch Changes

- [#4208](https://github.com/marko-js/marko/pull/4208) [`69a2adb`](https://github.com/marko-js/marko/commit/69a2adbd39733d259db698a812b6c67d037460c9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Allow hoisted tag variables to be `undefined` in debug builds, fixing a false `Hoisted values must be functions` error when a dynamic tag with a falsy tag name does not render.

- [#4305](https://github.com/marko-js/marko/pull/4305) [`07a3199`](https://github.com/marko-js/marko/commit/07a31994990c89cedd9d5fa98516c1d1ba6cdd61) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop declaring `$global` in the server render when every `$global` read sits in a value the compiler drops, such as an attribute the child tag never reads, a repeated native attribute, or the `of=` of an empty `<for>`.

- [#4297](https://github.com/marko-js/marko/pull/4297) [`b421f86`](https://github.com/marko-js/marko/commit/b421f86feffdc057906f3998c454956f37c77a88) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix an html compile crash (`Cannot read properties of null (reading 'isExpressionStatement')`) when hoisting a serialized rest alias whose owning section is the program itself, such as a `{ a, ...rest }` destructure spread inside an `<else>`

- [#4315](https://github.com/marko-js/marko/pull/4315) [`2a105f3`](https://github.com/marko-js/marko/commit/2a105f3d109d1a26011dc7402c4da8d5b2bc2cd4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of undefined` error when content that resumes after its owner, such as the body a lazily loaded tag passes to a child or content behind a `<try>` placeholder, reads two values of its owner and only one of them was sent to the browser. Resumed content now re-renders only for a value the page changed while the content was pending, instead of for any value the server happened to send.

- [#4314](https://github.com/marko-js/marko/pull/4314) [`7b55f27`](https://github.com/marko-js/marko/commit/7b55f27a1b8ec975fe0e2dc9b089916fdb327645) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Link a template into the page entry only when its own code revives it: a scope that serializes only behind param reasons links nothing (a client-fed param implies a parent with client work, which already bundles the template), and a native tag variable nothing reads no longer serializes its element.

- [#4304](https://github.com/marko-js/marko/pull/4304) [`4ebc06d`](https://github.com/marko-js/marko/commit/4ebc06d136f5419e067e479a33167399031ecb2b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The `content` attribute of native tags now rejects a string in TypeScript, except on `<meta>`, where `content` is the HTML attribute. A string was never rendered as content: the server threw `` Invalid `content` attribute ``, so `<button content="Save"/>` or `render({ content: "Save" })` against an `Input` extending `Marko.HTML.Button` type-checked and then failed at runtime.

- [#4309](https://github.com/marko-js/marko/pull/4309) [`f41fa21`](https://github.com/marko-js/marko/commit/f41fa21c8213870ab42f99ff0c293cdeafa806d9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reuse an already hoisted serialize guard in the server output when a guard combines parameters of nested sections, instead of repeating the runtime check inline.

- [#4305](https://github.com/marko-js/marko/pull/4305) [`cdba8bb`](https://github.com/marko-js/marko/commit/cdba8bba9bb71a35bc605fba02316456bf3f479a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile an unread `<const>`, `<id>` or `<let>` whose value is bare `$global` or `$signal` for the client. It used to fail with "Marko internal error: analysis marked this template's setup export as empty but translation produced statements for it", or leave the dropped value in setup when the template had other setup work. The server render no longer evaluates an unread `<const/s=$signal/>` either, which used to throw "Cannot use $signal in a server render."

- Updated dependencies [[`13cea0d`](https://github.com/marko-js/marko/commit/13cea0ded36449c9cba179deee554fb26b265555), [`6c36c96`](https://github.com/marko-js/marko/commit/6c36c9652df4663bb10f155d10f33b655d9db1f2), [`05b06d7`](https://github.com/marko-js/marko/commit/05b06d77ffd2c25dfb30b4acd222f1fab4b3f854), [`70451d2`](https://github.com/marko-js/marko/commit/70451d297746a9d5a4804308134d8ebaa44d0a31), [`0878583`](https://github.com/marko-js/marko/commit/0878583b3519daeb176b1e143e2943e3b10e717f)]:
  - @marko/compiler@5.42.9

## 6.3.55

### Patch Changes

- [#4292](https://github.com/marko-js/marko/pull/4292) [`a81b35e`](https://github.com/marko-js/marko/commit/a81b35e190786f7b001e0c17248ac4115ce523bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep the comments of a body that has no statements, such as `<button onClick() { /* todo */ }>`, without the stray `;` that source output printed before them, and keep the comments of a `static`, `server` or `client` block that holds only comments, which were dropped. A shorthand method also keeps its directives, such as `"use strict"`. The new `parseBlock` helper in `@marko/compiler/babel-utils` parses statements as a block that holds them. A `<script>` whose body has no statements, such as `<script value() {}/>`, no longer registers an effect, which left the client template referencing a setup function it never defined.

- Updated dependencies [[`a81b35e`](https://github.com/marko-js/marko/commit/a81b35e190786f7b001e0c17248ac4115ce523bb)]:
  - @marko/compiler@5.42.8

## 6.3.54

### Patch Changes

- [#3313](https://github.com/marko-js/marko/pull/3313) [`8e03f4a`](https://github.com/marko-js/marko/commit/8e03f4a272dfb30800486595bc58acd84668f544) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add the native `<search>` tag.

- [#4232](https://github.com/marko-js/marko/pull/4232) [`daeeb0e`](https://github.com/marko-js/marko/commit/daeeb0e7375e8aeb9b72070eb8c485166ccb2e98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An attribute tag `<for>` nested within an attribute tag `<if>`, `<else-if>` or `<else>` now passes every attribute tag it repeats, instead of only the last.
  An attribute tag `<if>` chain whose branches hold different attribute tags now passes each branch's attribute tags on the client, instead of dropping them or failing to compile when the child reads only some of them.
  `<@catch>` and `<@placeholder>` content created by an attribute tag `<for>` now receives the loop's params when a `<try>` renders it on the client, instead of rendering without them.
  Content an attribute tag `<for>` creates now keeps the loop's params when the client first renders it after resume (a child opening a list, rendering a saved item or showing a `<@catch>`), instead of rendering them empty.

- [#4256](https://github.com/marko-js/marko/pull/4256) [`4be1b92`](https://github.com/marko-js/marko/commit/4be1b927098f694666b775bb9d99b477055245f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A section nested within content an attribute tag `<for>` creates (an `<if>`, `<for>`, dynamic tag body, or another tag's attribute tags inside `<@item>`) now receives the loop's params when rendered on the client, instead of rendering without them or throwing. The loop's params also keep their defaults, spreads and lazy reads there, and a static loop no longer resumes its content.

- [#4288](https://github.com/marko-js/marko/pull/4288) [`2426fa5`](https://github.com/marko-js/marko/commit/2426fa5d6ddea40af21ddbf964d7879daa231476) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Trim a few bytes from the client runtime of every page that uses `<await>`.

- [#4258](https://github.com/marko-js/marko/pull/4258) [`b8f1014`](https://github.com/marko-js/marko/commit/b8f1014320a3e1c629016b4b05d5f90093a8eb39) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Changing an `<await>` value while its server-rendered content is still streaming no longer throws, and the content shows the latest value once it arrives.

- [#4263](https://github.com/marko-js/marko/pull/4263) [`a90c855`](https://github.com/marko-js/marko/commit/a90c8552bd8aaac95acb417e46cafa0fb068fd20) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Note in the cheat sheet that `$!{}` and `<html-script>`/`<html-style>` contents are written as-is and must not receive user-provided content.

- [#4235](https://github.com/marko-js/marko/pull/4235) [`8544424`](https://github.com/marko-js/marko/commit/854442478896912b28a4a6bbcbbd9d8bb43027fb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A derived `<const>` whose property is read elsewhere (`xs.length`) is no longer inlined into a collapsed intersection, so the client runs the signal that feeds that property instead of leaving dependent values `undefined`.

- [#4243](https://github.com/marko-js/marko/pull/4243) [`96ef015`](https://github.com/marko-js/marko/commit/96ef01519610ee3c9dff65ad892fe451570e9c6e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content a parent builds again on the client after resume, such as a new item of an attribute tag `<for>` over changing input, now receives the values it reads from its parent (including a constant input or a never-assigned `<let>`) instead of rendering without them.

- [#4236](https://github.com/marko-js/marko/pull/4236) [`5b7b719`](https://github.com/marko-js/marko/commit/5b7b719c536719a3db4d1fedfcbf3df068d4e017) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A variable or param named `_` no longer collides with the owner scope in debug builds.

- [#4291](https://github.com/marko-js/marko/pull/4291) [`a63532b`](https://github.com/marko-js/marko/commit/a63532b0b1807321c099ef4b52a697a985b0d6d3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The body and attribute tag content of a dynamic tag whose name the compiler cannot resolve, such as `<${input.as}>`, keep the values they read after resume when a component passed as that name renders them later, for example behind its own `<if>`. Those values reach the browser only when the component sends the content there, so attribute tag content no longer serializes everything it reads on every render.

- [#4261](https://github.com/marko-js/marko/pull/4261) [`a9d8a07`](https://github.com/marko-js/marko/commit/a9d8a070ce51439abbb2b7aec73384af96302862) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Let a tag variable inside a dynamic tag's body be read from outside it when the tag name is falsy, including after the name is toggled on a resumed page.

- [#4281](https://github.com/marko-js/marko/pull/4281) [`1c142cd`](https://github.com/marko-js/marko/commit/1c142cd5bee6a88639a5b624ea7108345aaac376) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Assigning to a property destructured from a dynamic tag's variable (`<${tag}/{ value }/>` with `value++` in a handler) no longer throws `ReferenceError: $valueChange is not defined` on every server render. The assignment now calls the tag's returned `valueChange`, as it already did for a custom tag.

- [#4266](https://github.com/marko-js/marko/pull/4266) [`67d0215`](https://github.com/marko-js/marko/commit/67d0215d743cecfe35372e78e0a83acd40df7b89) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Point an `<effect>` with body content at its replacement, `<script>`, which runs its body as code, instead of reporting that `<effect>` does not support body content.

- [#4284](https://github.com/marko-js/marko/pull/4284) [`6d721cb`](https://github.com/marko-js/marko/commit/6d721cbdae278714aca9544561aa7851fc57c40c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Server rendering checks whether a flushed scope has values to send without allocating an array of its keys.

- [#4254](https://github.com/marko-js/marko/pull/4254) [`b419872`](https://github.com/marko-js/marko/commit/b41987249fe339b471ac814300b25767ca418d9c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<for by>` key (`row.id` with `by="id"`) is read as a constant within its branch, like an index key, since a branch is keyed by it. Its reads no longer create signals or per-branch state, a keyed selector comparison drops the key from its intersection, and resumed HTML no longer writes the key twice.

- [#4254](https://github.com/marko-js/marko/pull/4254) [`b419872`](https://github.com/marko-js/marko/commit/b41987249fe339b471ac814300b25767ca418d9c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A property of a `<for>` loop key (`${key.length}` in `<for|key| in=obj>`) now renders in branches created in the browser.

- [#4272](https://github.com/marko-js/marko/pull/4272) [`d52fa58`](https://github.com/marko-js/marko/commit/d52fa588375cd9c947bc160e2435efa7426fb8f9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content that streams in out of order (a `<try>` with a `@placeholder`) or loads lazily (`load`) no longer becomes interactive while in-order content, such as an `<await>` without a placeholder, is still streaming. Its effects now wait with the rest of the page's, so a value changed meanwhile can no longer leave the in-order content showing the server's stale value.

- [#4240](https://github.com/marko-js/marko/pull/4240) [`cb7a14c`](https://github.com/marko-js/marko/commit/cb7a14c40acf1282d25ee8af08b24ef6211b01cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A derived value that the server skipped because its intersection partner's changes recompute it is now serialized when a serialized value on that recompute path (such as `list.length`) can stop the recompute after resume. Previously a same-length update left it `undefined` and rendered the wrong branch.

- [#4264](https://github.com/marko-js/marko/pull/4264) [`ca8bfdd`](https://github.com/marko-js/marko/commit/ca8bfddd579e0b72fe72c59dc884faa76e3a8bb7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content streamed in order after the page resumed is walked even when its chunk carries no resume data, so later client updates reach it.

- [#4279](https://github.com/marko-js/marko/pull/4279) [`27ca957`](https://github.com/marko-js/marko/commit/27ca957a66d06e26f346999b2584787e00373cd7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A custom tag whose content reads `input` or contains an `<if>` now keeps what its import declares: a `load` import stays lazy on the client instead of being bundled into the page, and a name import (`import Wrap from "<wrap>"`) no longer compiles to a browser import of the unresolvable `"<wrap>"`. Using a `load` import above the import statement is now a compile error instead of a silent eager load.

- [#4271](https://github.com/marko-js/marko/pull/4271) [`aeb74ea`](https://github.com/marko-js/marko/commit/aeb74ead3e41d433536029fc0c38095bfb6a0e43) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resume error for a `<for>` loop's key read inside an `<await>` body whose content streams in after the loop, and stop sending a subscriber set for it: the key never changes within its row.

- [#4275](https://github.com/marko-js/marko/pull/4275) [`7cd2056`](https://github.com/marko-js/marko/commit/7cd2056896ad205a235efccfac1292127ef913c1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag with more than fifteen params no longer serializes resume markers and values for its later params when the caller passes them constants.

- [#4249](https://github.com/marko-js/marko/pull/4249) [`aa8dbcb`](https://github.com/marko-js/marko/commit/aa8dbcbd95cb8b1ea3d280488d52c7f0e84fbc62) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A value spread onto one element and passed through a function in another element's spread (`<div ...attrs/>` with `<div ...withCount(attrs, count)/>`) is now serialized, so that spread keeps the value when it re-runs after resume.

- [#4249](https://github.com/marko-js/marko/pull/4249) [`aa8dbcb`](https://github.com/marko-js/marko/commit/aa8dbcbd95cb8b1ea3d280488d52c7f0e84fbc62) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content rendered only through a native tag spread (`<div ...attrs>` with `attrs.content`, including attribute tag items spread in a `<for of>` or `<for in>`, forwarded to a child that spreads them, or spread into a custom tag that spreads its input) is no longer registered for resume, so its renderer, and anything only it keeps, tree-shakes out of the client bundle. Content spread directly also no longer writes the closures it would need to be rebuilt when nothing can rebuild it.

- [#4282](https://github.com/marko-js/marko/pull/4282) [`36126db`](https://github.com/marko-js/marko/commit/36126dbcc09ad99efba110152d5aa72300b0bd17) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<define>` tag declared and rendered inside another `<define>` body no longer makes the client module throw `ReferenceError: Cannot access '…__walks' before initialization` when it loads.

- [#4274](https://github.com/marko-js/marko/pull/4274) [`e6fb8b8`](https://github.com/marko-js/marko/commit/e6fb8b8072fcd710efba85b82ae6adeec4e207f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag named by a `<const>` that may be a template or nullish, such as `<const/x=show ? Tag : null>` then `<${x}>`, renders its body in place while the value is nullish instead of always rendering the template.

- [#4286](https://github.com/marko-js/marko/pull/4286) [`2e530b9`](https://github.com/marko-js/marko/commit/2e530b9b977da51a09df0404f5d44abf790dd234) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A template whose only `$global` reads are unused values (`<const/unused=$global.foo/>`) no longer looks up `$global` in its server render.

- [#4233](https://github.com/marko-js/marko/pull/4233) [`52cf5d7`](https://github.com/marko-js/marko/commit/52cf5d7f93a8ff8b4842771154eb2ed7a86045ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A server render no longer reads the wrong value, or throws, through a member of a tag variable renamed for sharing its name (`<div><const/x/>${x.n}</div><div><const/x/>${x.n}</div>`).

- [#4234](https://github.com/marko-js/marko/pull/4234) [`fc3bd9f`](https://github.com/marko-js/marko/commit/fc3bd9f1c2351ad641f946b0fb68ade8de017fa6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A value read through a destructured rest param (`|{ id, ...rest }|` then `rest.extra`, or `|{ ...all }|` then `all`) no longer throws when the server serializes it.

- [#4239](https://github.com/marko-js/marko/pull/4239) [`5ebc005`](https://github.com/marko-js/marko/commit/5ebc005f60e31be303d1fa7c32b3a0b2aaa8c411) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an "Unable to serialize" server error when a `<define>` renders its content conditionally (including through another or the same `<define>`) and that content reads values from where it is called.

  Fix a `_ is not a function` client error when a `<define>` with client-side setup is both rendered as a tag and passed as a dynamic tag value.

- [#4269](https://github.com/marko-js/marko/pull/4269) [`329f770`](https://github.com/marko-js/marko/commit/329f770f15d2599b3ec6da174b239868291f778a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Share one lazy loader between every tag that loads the same template with the same trigger, instead of creating one per tag.

- [#4270](https://github.com/marko-js/marko/pull/4270) [`91cbc80`](https://github.com/marko-js/marko/commit/91cbc80cada4e0c2e446d81b0cbffdb1688d2b19) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A value spread onto a native tag inside a nested branch, or beside an attribute that changes on its own, keeps its attributes when the tag re-renders after resume. Content that streams in after the page resumed now shows values changed while it was pending, including behind a `<try>` placeholder in another component, and no longer blanks one that never changed. A `<define>` body called inside a branch the client re-creates keeps the values it closes over, and one that is both called directly and rendered as a dynamic tag no longer throws when it closes over a value. Fewer values reach the browser: a native tag with a spread sends its attribute values only when a client render reads them, and a value read inside a branch is not sent when every change that re-creates the branch recomputes it.

- [#4265](https://github.com/marko-js/marko/pull/4265) [`4f1c727`](https://github.com/marko-js/marko/commit/4f1c72706275628c4df785db6212a87aabef8055) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Suggest `static` for `interface X { ... }` and `enum X { ... }` written at the template root, instead of reporting an invalid attribute name.

- [#4229](https://github.com/marko-js/marko/pull/4229) [`ec77d73`](https://github.com/marko-js/marko/commit/ec77d73698eb26a6b5bbd7c14bf07826bedd6985) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag param's default (`<child|y = fallback|>`) now applies on the client, and a tag with no body no longer fails to compile when its params have defaults.

- [#4277](https://github.com/marko-js/marko/pull/4277) [`f467422`](https://github.com/marko-js/marko/commit/f467422c21b9b03880bfcde2c6c2714ba873dd1f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag name that may be a `<define>` or another tag's variable, such as `<${show ? Foo : "div"}>`, registers its body for the client, so that tag can still render the body after resume.

- [#4231](https://github.com/marko-js/marko/pull/4231) [`2298b9d`](https://github.com/marko-js/marko/commit/2298b9d803e4b0d12961825032b3d32069cb4908) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<for>` without `by=` (`of=`, or `to=`/`until=` counting from 0 by 1) keys its branches by index, so it now compiles to a loop that only appends and removes at the end, and ships without the keyed move planner.

- [#4285](https://github.com/marko-js/marko/pull/4285) [`441e5b8`](https://github.com/marko-js/marko/commit/441e5b89254cda4445429d89cdabe64a11ae117c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An `<await|result|=promise>` whose `result` is never read no longer reads a variable that was never declared, which threw `is not defined` in the browser, or in the server render when `promise` came from a `<let>`. An `<id/unused=value/>` whose variable is never read no longer breaks the browser compile, or throws `is not defined` in the browser when it sits beside other setup content or inside a `<for>`.

- Updated dependencies [[`8e03f4a`](https://github.com/marko-js/marko/commit/8e03f4a272dfb30800486595bc58acd84668f544), [`d36b447`](https://github.com/marko-js/marko/commit/d36b4477217efb78711d7e375c74f9cf3607ecbf), [`8af26eb`](https://github.com/marko-js/marko/commit/8af26eb6663760af69ec3ad86c9207d3e6d0b2cb), [`6485a1f`](https://github.com/marko-js/marko/commit/6485a1ff7c2ee962beed8a30347de9fbe314b281), [`0bde97c`](https://github.com/marko-js/marko/commit/0bde97c4cb198039aedb7f3fe13b9680c237e060), [`413c8f3`](https://github.com/marko-js/marko/commit/413c8f351792c6c3f3826590fe33a19150e1760c), [`348266e`](https://github.com/marko-js/marko/commit/348266e2ddcb07434ffa08c7eaef42132dfc3749), [`1c73664`](https://github.com/marko-js/marko/commit/1c73664f966a0ad26ea1ad71e9aa1d693ea30ae5), [`0848d17`](https://github.com/marko-js/marko/commit/0848d173030cf990e3fc23fc097cc70111e2b007), [`1c73664`](https://github.com/marko-js/marko/commit/1c73664f966a0ad26ea1ad71e9aa1d693ea30ae5), [`4c04d1d`](https://github.com/marko-js/marko/commit/4c04d1df5b6527355b7093d9ae5f29d4355a9f0a), [`710a6f2`](https://github.com/marko-js/marko/commit/710a6f2c727321a673f3aaa1a23551ab070f8790)]:
  - @marko/compiler@5.42.7

## 6.3.53

### Patch Changes

- [#4223](https://github.com/marko-js/marko/pull/4223) [`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An analyze error in a template loaded for a tag is now reported against that template's file. Previously the parent re-recorded it, printing the parent's filename and code frame at the child's line and column.

- [#4225](https://github.com/marko-js/marko/pull/4225) [`c715020`](https://github.com/marko-js/marko/commit/c715020ea863bb8c153e6f9a21655a20a61ead68) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag's native branch registration now ships as a runtime feature module imported by the templates that need it, instead of a `_resume_dynamic_tag()` call emitted in each of them.

- [#4223](https://github.com/marko-js/marko/pull/4223) [`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A function that reaches a change handler through a variable, such as a `<const>` or a parent's input (`<let/x:=input.value/>`, `<input value:=input.value/>`), is now registered for resume. Previously the handler was serialized without its function being registered, so SSR threw `Unable to serialize` in development and dropped the handler in production.

- [#4223](https://github.com/marko-js/marko/pull/4223) [`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A function or content a `<let>` starts with now registers exactly when the let serializes, including one that reaches it through a variable. Previously a function written in a `<let>` always registered, even when nothing serialized the let, and one arriving through a `<const>` (or content the let held) never did, so SSR threw `Unable to serialize` once the let serialized.

- [#4216](https://github.com/marko-js/marko/pull/4216) [`9eeb85b`](https://github.com/marko-js/marko/commit/9eeb85b392e5dc87c2e36d26201069de811d6795) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Assigning, updating or deleting a member of a tag variable (`settings.theme = "light"`, `count.n++`) now mutates the object instead of writing to a copy of that property, and no longer compiles to invalid JavaScript (`$scope.ctx?.fillStyle = "red"`) when the variable may be nullish.

- [#4222](https://github.com/marko-js/marko/pull/4222) [`64302c8`](https://github.com/marko-js/marko/commit/64302c83ac6e7531e640714d3cd4558ed6aa64ca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The body of a dynamic tag whose name is always a string (`<${big ? "h1" : "h2"}>`) is no longer registered for resume: only a component receives the body as a value, so the server writes just its id and the client never looks it up.

- [#4220](https://github.com/marko-js/marko/pull/4220) [`e8221a5`](https://github.com/marko-js/marko/commit/e8221a59488c9b02589b93d7876584c5d4e8ee7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A native dynamic tag's variable resumes when the tag's own signal is left out of the bundle (a constant tag name), instead of reading `undefined`. A variable the client never reads no longer registers its getter.

- [#4223](https://github.com/marko-js/marko/pull/4223) [`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A template that renders itself outside a branch, which never terminates, is now a compile error instead of a dom module that throws a `ReferenceError` when it loads.

- [#4220](https://github.com/marko-js/marko/pull/4220) [`e8221a5`](https://github.com/marko-js/marko/commit/e8221a59488c9b02589b93d7876584c5d4e8ee7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag's variable that nothing reads or assigns no longer makes the tag resume, so it adds no resume data, markers or client code, and no longer makes an otherwise static page interactive.

- Updated dependencies [[`73c0cfc`](https://github.com/marko-js/marko/commit/73c0cfcb2724281674f25b379f34d25381a81054), [`d1210d2`](https://github.com/marko-js/marko/commit/d1210d28b325d5f0499f3cfcd79cc13911a4c168)]:
  - @marko/compiler@5.42.6

## 6.3.52

### Patch Changes

- [#4180](https://github.com/marko-js/marko/pull/4180) [`c35436c`](https://github.com/marko-js/marko/commit/c35436c3c9d7a251c2f6c70d5948ac4cf78659a5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compiling an in-memory source whose filename names a directory that does not exist no longer throws `ENOENT`; the sibling style/component lookup treats an unreadable directory as having no files.

- [#4185](https://github.com/marko-js/marko/pull/4185) [`82a520d`](https://github.com/marko-js/marko/commit/82a520db376ce52af5fd9e7a386a287fabb05c28) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resume crash (`fn is not a function`) in optimized builds when a `<let>` was only assigned from code that is never emitted: an attribute the child tag never reads, or a function held by an unread `<const>`. Such a binding no longer counts as state, so the server stops serializing resume data (including a `<try>` placeholder's pending closure replay) for a signal the client bundle correctly tree-shakes. A controllable `<let>`'s change handler and a rest sibling's `Change` exclusion likewise follow only the assignments that are emitted, and a value with no side effects (no call, `new` or assignment outside a function body) is no longer emitted when nothing reads its variable (a `<let>` included, when nothing assigns it either). A spread on a custom tag whose child reads nothing from it is no longer evaluated by the server render either, matching the client. A `<try>` placeholder's pending closure replay is also skipped when no effect or registered function can assign the state it closes over, since a resumed instance runs nothing else.

- [#4202](https://github.com/marko-js/marko/pull/4202) [`be554dc`](https://github.com/marko-js/marko/commit/be554dcde17e59bd3d92c56e4698e43251175030) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Content passed to a same-file `<define>` resolves its serialize reason through the call site, as content passed to a tag in another file already did, so static content no longer registers for resume (and bundles) just because the root scope has state.

- [#4182](https://github.com/marko-js/marko/pull/4182) [`fc21c51`](https://github.com/marko-js/marko/commit/fc21c518a146c2e4de6108e1474a682c6d47bac3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove the `declare module "*.marko"` block from the published types. `index.d.ts` is a module, so the block was a module augmentation that never applied to anything; typing `.marko` imports is `@marko/language-tools`' job, and a wildcard would type away a missing or misspelled template.

- [#4203](https://github.com/marko-js/marko/pull/4203) [`bae6ccd`](https://github.com/marko-js/marko/commit/bae6ccd574e40d238c69d5b94151e5b2d5a3cf84) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag body registers for resume on what can actually name it rather than unconditionally. When the name is always a string, that is the tag's own serialize reason: never when the tag cannot resume, unconditionally when the reason is static, and as a droppable side effect when it depends on params, so the tag's signal keeps the registration exactly where client code can change the tag. When the name only ever resolves to known templates, it is those templates' reasons for serializing their content, mapped through the tag's attributes, as content passed to a known tag already resolves. A name that may be anything else keeps registering, since a component can serialize the body for reasons of its own.

- [#4164](https://github.com/marko-js/marko/pull/4164) [`1597fc1`](https://github.com/marko-js/marko/commit/1597fc18e8d492811bbdee6622115f1e060429d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A dynamic tag's body depends on the tag expression the way a branch body depends on its condition, so its scope only serializes when that expression can change client side.

- [#4179](https://github.com/marko-js/marko/pull/4179) [`c58731c`](https://github.com/marko-js/marko/commit/c58731c1d2c6d34245cea8dd10c726a4af3b3449) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<for>` parameter beyond what its iteration form provides (`|item, index|` for `of=`, `|key, value|` for `in=`, one value for `to=`/`until=`) is a compile error instead of silently `undefined`.

- [#4197](https://github.com/marko-js/marko/pull/4197) [`a9a6ddd`](https://github.com/marko-js/marko/commit/a9a6ddd52501b382d2e2eb62bfe634cc7984e92b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep an intersection subscribed when one of its values is derived through another intersection, so it no longer renders stale

- [#4188](https://github.com/marko-js/marko/pull/4188) [`323aafa`](https://github.com/marko-js/marko/commit/323aafa4e42b6ce08d48398137821e80f8faddf0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A value serialized in an earlier flush and read once later is referenced by its path instead of being bound to a register first; the binding is claimed only if it is read again.

- [#4190](https://github.com/marko-js/marko/pull/4190) [`7698310`](https://github.com/marko-js/marko/commit/7698310f946fe4ba7fdcd474ed0e30e9f1ec1c17) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a lazily loaded template that reads no `input` never rendering when passed to a dynamic tag.

- [#4158](https://github.com/marko-js/marko/pull/4158) [`a8ea554`](https://github.com/marko-js/marko/commit/a8ea554bbba9a0a598330b3e3d1d4a3fddd445fb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize reasons keep their sources when forced, the serialize walk answers once per value and property path, and a guard used once is no longer hoisted.

- [#4177](https://github.com/marko-js/marko/pull/4177) [`c9a0556`](https://github.com/marko-js/marko/commit/c9a0556fb24e4654d71079b5597bf133b533169f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A tag variable called with optional chaining (`el?.()`, or a hoisted `focusIt?.()`) is read like a plain call instead of compiling to an undeclared identifier.

- [#4162](https://github.com/marko-js/marko/pull/4162) [`3ea218a`](https://github.com/marko-js/marko/commit/3ea218a69cfcd9606a5b75dce236e4f6987a4182) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A property read through a renamed value (`<const/a=item/>` then `a.id`, or `rest.label` after `<const/{ ...rest }=input/>`) is the root value's property: one read, and a child template asks its caller for that property alone. Dev runtime entries list every dom feature module so the optimizer sees them up front.

- [#4185](https://github.com/marko-js/marko/pull/4185) [`82a520d`](https://github.com/marko-js/marko/commit/82a520db376ce52af5fd9e7a386a287fabb05c28) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a build failure (`"$input_x" is not exported`) for a tag that renders itself and then passes an input only to a child that ignores it. The recursive call judged the input as read before that attribute was dropped, and the stale answer kept it in the tag's exported params while its signal was pruned.

- [#4201](https://github.com/marko-js/marko/pull/4201) [`5bf546b`](https://github.com/marko-js/marko/commit/5bf546bcefd4be919a228d80c60d387c29ab7cf9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A registration the DOM output makes at the module top level (an exported function, a class API host) assigns into the resume registry, now exported as `_resumed`, instead of calling `_resume`: fewer bytes per registration and no call.

- [#4149](https://github.com/marko-js/marko/pull/4149) [`b1f6f86`](https://github.com/marko-js/marko/commit/b1f6f863915a003a64b0e0732060e6e3e85e2b2d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Encode a call site's serialize reason as two bits per param-reason group, composing dynamic guards arithmetically instead of allocating a keyed object.

- [#4132](https://github.com/marko-js/marko/pull/4132) [`66c2882`](https://github.com/marko-js/marko/commit/66c2882d89ead4041f1ad96bacf5cb0bcdba8e4c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the client walk for a `<style>` with dynamic rules followed by sibling elements, and move a branch's edges with an unescaped `$!{}` hole that is the branch's whole content.

- [#4178](https://github.com/marko-js/marko/pull/4178) [`6b647f5`](https://github.com/marko-js/marko/commit/6b647f5edc9f6e75bca7a84bacbd2b8992344f7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An unresolved tag no longer suggests its own name, and a tag that differs from a known tag only by case (`<DIV>`) is told tag names are case-sensitive.

## 6.3.51

### Patch Changes

- [#4122](https://github.com/marko-js/marko/pull/4122) [`d55e660`](https://github.com/marko-js/marko/commit/d55e660683c85259f19cf4ff6d548b191f44aecf) Thanks [@rturnq](https://github.com/rturnq)! - Fix resume error ("Cannot read properties of undefined (reading 'data')") when a non-serialized value such as `input` is read inside an `<await>` body under a `<try>` with `<@placeholder>`: the pending closure effect is now gated on the same serialize reason as the value it reads.

## 6.3.50

### Patch Changes

- [#4095](https://github.com/marko-js/marko/pull/4095) [`f95cd6a`](https://github.com/marko-js/marko/commit/f95cd6a4cdfad4a8c1cc6cfb66b7060180e767df) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize static native dynamic tag names (`<${"br"}/>`) before analysis so they use the same void-element, textarea, and text-only handling as direct native tags. Genuinely dynamic tag names and custom/core tag collisions retain their existing dynamic behavior.

- [#4116](https://github.com/marko-js/marko/pull/4116) [`17ea1d0`](https://github.com/marko-js/marko/commit/17ea1d0c08d701a572fabe054488862712cd9b06) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix custom tags that shadow a text-only native tag (`title`, `textarea`) dropping their body content

- [#4121](https://github.com/marko-js/marko/pull/4121) [`07b202d`](https://github.com/marko-js/marko/commit/07b202d0819e3be20f32d5685c1c74f5d97b35ea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a bound PascalCase tag (eg `<Layout>`) compiling as a dynamic tag when its direct child is a control flow tag such as `<if>`.

- [#4095](https://github.com/marko-js/marko/pull/4095) [`2e052fc`](https://github.com/marko-js/marko/commit/2e052fc955c67d91083146b738624db156e0d9db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Decode HTML character references in literal `<title>` text before client updates, matching the server render without decoding interpolated values.

- Updated dependencies [[`f5df06a`](https://github.com/marko-js/marko/commit/f5df06a275483a5fb5469f61759224e5defc91bc)]:
  - @marko/compiler@5.42.5

## 6.3.49

### Patch Changes

- [#4097](https://github.com/marko-js/marko/pull/4097) [`29d1db2`](https://github.com/marko-js/marko/commit/29d1db2bd86ef49bbeaf00c2d14af73e1b9b53d6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix custom tags that form a cycle across files (`<cyc-a>` renders `<cyc-b>`, which renders `<cyc-a>`). The site that closes the cycle now renders through the dynamic tag runtime instead of composing the not-yet-analyzed child's template, which produced a `Cannot access '$template' before initialization` error in the client bundle.

- [#4090](https://github.com/marko-js/marko/pull/4090) [`cae3409`](https://github.com/marko-js/marko/commit/cae3409998f555789ab09f48541fb330ea26efc0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Register functions passed to a child template that spreads them onto a dynamic tag. A native dynamic tag serializes its event handlers regardless of the parent's serialize guards, so the parent left them unregistered and SSR threw `Unable to serialize (reading ["EventAttributes:..."])`.

- [#4091](https://github.com/marko-js/marko/pull/4091) [`7a669e3`](https://github.com/marko-js/marko/commit/7a669e3f15ca1da93b80cc38adf3779daa055727) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<for|...args|>` serializing its params under a generated name nothing declared, which threw a `ReferenceError` at render once a handler read `args`.

- [#4093](https://github.com/marko-js/marko/pull/4093) [`51afc53`](https://github.com/marko-js/marko/commit/51afc53377275935e4ca26e3dab6d2f1124d01e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize less resume data by letting the client walker infer what the markers already imply:

  - A `<try>` no longer serializes its `BranchAccessor`; the walker reads it off the branch end mark. Its `@catch` and `@placeholder` renderers ship only when something inside the boundary resumes: a body that finished synchronously without a resume write drops the boundary entirely, and a body that went async before writing anything sends the renderers once it settles with resumable content (or once its catch fires with resumable content). This covers placeholder-only boundaries too.
  - A scope that writes a node or branch end marker no longer serializes `ClosestBranchId`; the walker parents every marker's owner when the enclosing branch ends. The translator knows which markers a section writes and under which guard, so `_resume_branch` (and the link an effect in async or lazy content writes) is dropped or guarded at compile time.
  - Reordered content (a placeholder body, an async catch) is bracketed by the reorder runtime so the walker parents its branches and owners to the branch that encloses it. This also fixes a throw from a nested placeholder-only `<try>` escaping the enclosing `@catch`, because such branches previously never got a parent.

  Scope data that lands after a branch was destroyed no longer revives that scope.

- Updated dependencies [[`29d1db2`](https://github.com/marko-js/marko/commit/29d1db2bd86ef49bbeaf00c2d14af73e1b9b53d6), [`26e88cd`](https://github.com/marko-js/marko/commit/26e88cd71a42c75f01d760ae874f866462ad9f9e)]:
  - @marko/compiler@5.42.4

## 6.3.48

### Patch Changes

- [#4074](https://github.com/marko-js/marko/pull/4074) [`1526955`](https://github.com/marko-js/marko/commit/152695589df85ca41ca546330b96fae4dc0659ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a lazily loaded tag's nested tags losing their setup when the tag also receives attributes: the DOM is now cloned in the same run as setup, so a nested `<let>` seeds and a nested `<return>` reaches the tag variable. Input chunks buffered while the module lands render with that batch instead of a frame behind it.

## 6.3.47

### Patch Changes

- [#4071](https://github.com/marko-js/marko/pull/4071) [`1080f81`](https://github.com/marko-js/marko/commit/1080f81799b576c04abb252979a9dd4935981d5b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resume claiming the wrong DOM node for a placeholder that renders empty on the server (eg `<div/>${value}` where `value` starts empty and is assigned later). Placeholders now serialize a single `_text_resume`/`_html_resume` call which writes an `EmptyText` resume marker when the rendered text is empty, letting resume create the text node instead of guessing a neighbor.

  Fix resume of an unescaped placeholder (`$!{value}`) whose markup parses to multiple top-level nodes: the server now brackets the markup with range markers so resume reconstructs the full range (including its last-child accessor), instead of claiming only the final node and orphaning the rest on the first client update.

  This also removes the `<!>` separator comments previously written for empty positions and shrinks both the SSR output and the client resume runtime.

- [#4068](https://github.com/marko-js/marko/pull/4068) [`a0d1bc1`](https://github.com/marko-js/marko/commit/a0d1bc1e215b14e30a91e1381e3b75333b0f2849) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Improve the `<show>` missing-`value=` error when the condition was written as another attribute: `<show if=cond>` now suggests `<show=condition>` and points the code frame at the offending attribute.

## 6.3.46

### Patch Changes

- [#4058](https://github.com/marko-js/marko/pull/4058) [`a9a95c3`](https://github.com/marko-js/marko/commit/a9a95c3ab64573ac5fa48f19a43f401fafe6061c) Thanks [@rturnq](https://github.com/rturnq)! - Fix `<if>`/`<for>` as the only child of a custom tag whose name shadows a native element (eg `tags/menu.marko`) borrowing that tag's node marker; the content crashed when re-rendered on the client because the marker lives in the parent's scope.

- [#4055](https://github.com/marko-js/marko/pull/4055) [`d8973d8`](https://github.com/marko-js/marko/commit/d8973d8550f413b1ed499da757f68debbed51a9f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make the server runtime tree-shakable: `patchDynamicTag`, the generator prototype patch, and the serializer's well-known tables are no longer module-import side effects, so bundlers can drop unused SSR runtime (a bare static-page SSR bundle drops ~4.7 kB minified / ~1.6 kB brotli).

- [#4062](https://github.com/marko-js/marko/pull/4062) [`cfa45f2`](https://github.com/marko-js/marko/commit/cfa45f269e926ba6df42f9bb493dbd43615eab5c) Thanks [@rturnq](https://github.com/rturnq)! - Fix a custom tag's returned value not reaching a later tag's variable in the browser when an earlier tag returns synchronously during setup (eg `<child/value/>` feeding `<Wrapper/wrapped=value/>`).

- [#4048](https://github.com/marko-js/marko/pull/4048) [`121d28c`](https://github.com/marko-js/marko/commit/121d28cdc11d1f0e7e8f5d83a317a0fadf8d4503) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report lazy module load failures in development: a loader script error or a
  rejected chunk import now logs a diagnostic (and records the dead channel)
  instead of leaving server-rendered content silently inert. Production
  output is unchanged.

- [#4053](https://github.com/marko-js/marko/pull/4053) [`13a4d9c`](https://github.com/marko-js/marko/commit/13a4d9c37ca16fbca4f2982e983b12dfc78dfacc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `<try>` boundaries with a `<@catch>` now share their parent's abort signal, so a consumer disconnecting mid-stream stops pending `<await>` regions under the try instead of leaving them rendering into a dead stream. Disconnects never fire the `@catch` content.

## 6.3.45

### Patch Changes

- [#4041](https://github.com/marko-js/marko/pull/4041) [`5193509`](https://github.com/marko-js/marko/commit/5193509df533f5a96106d2791e65135702835b35) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix content sections passed through another tag's body parameter resolving serialization from the child template's raw analysis: serialize reasons now dereference through the call site's expressions, fixing `Unable to serialize "input.<attrTag>" (reading content)` errors and dropping serialized data and registered renderers that were never needed.

- [#4035](https://github.com/marko-js/marko/pull/4035) [`b8c9b0d`](https://github.com/marko-js/marko/commit/b8c9b0d207ddc76d081c016809815f800f7ac165) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a child template's compile error instead of marking the parent tag unresolved, and name an imported tag in the missing-tag error rather than printing `<undefined>`.

- [#4037](https://github.com/marko-js/marko/pull/4037) [`4bdda78`](https://github.com/marko-js/marko/commit/4bdda787df61e96b5b08d92e4fd4b7b0dc6fd1c4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Page entries now link the topmost templates with client work instead of the root-most template, and only pull in and initialize the resume runtime when something actually resumes; a page whose only client code is static `client {}` statements just loads its modules.

- [#4043](https://github.com/marko-js/marko/pull/4043) [`b619291`](https://github.com/marko-js/marko/commit/b619291398f907706f6f01c0abee50c80c2bed72) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serializing a `RegExp` whose source contains `<`: a named group or lookbehind previously shipped as invalid regexp syntax (`/(?\x3Cname>a)/`), which threw a `SyntaxError` while parsing the resume script and broke hydration entirely. Sources containing `<` now serialize through the `RegExp` constructor and round-trip exactly.

- [#4044](https://github.com/marko-js/marko/pull/4044) [`55b76d1`](https://github.com/marko-js/marko/commit/55b76d1dcc52b5568f52b932bbb27e33eb1636e4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Suggest `static` when a module level JavaScript statement (`function`, `class`, `type`, `interface`, `enum`, `async function`, `declare`) parses as an unknown tag, instead of a misleading nearest-tag guess like `` Did you mean `<section>`? ``.

- Updated dependencies [[`b8c9b0d`](https://github.com/marko-js/marko/commit/b8c9b0d207ddc76d081c016809815f800f7ac165), [`ea72f0e`](https://github.com/marko-js/marko/commit/ea72f0e5b68b4c3f87ac7fb2bd7e4bbd2fb3c1f8), [`90e206e`](https://github.com/marko-js/marko/commit/90e206ea27b30e74bf3b9d676bd06aca352716dd)]:
  - @marko/compiler@5.42.3

## 6.3.44

### Patch Changes

- [#4025](https://github.com/marko-js/marko/pull/4025) [`0d16035`](https://github.com/marko-js/marko/commit/0d160351d834edc98eafc6030c5d465f4c0e0b34) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a dev-mode error when a client-reactive expression reads a `$global` key that was not serialized, instead of silently evaluating to `undefined`.

- [#4021](https://github.com/marko-js/marko/pull/4021) [`51d797a`](https://github.com/marko-js/marko/commit/51d797a5b492759b9995d75a1bac235b7ef59e8c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report an unresolvable tag name during analyze, so its `<let>`/`<const>` hint survives and every bad tag in a template reports instead of only the first.

- [#4018](https://github.com/marko-js/marko/pull/4018) [`242877d`](https://github.com/marko-js/marko/commit/242877d37a7e8bd48c0bf130f6aa2a0f8d4546da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Decode character references in a `<textarea>` body, so `<textarea>&lt;p&gt;</textarea>` renders `<p>` as `<title>` does.

- [#4022](https://github.com/marko-js/marko/pull/4022) [`32deb43`](https://github.com/marko-js/marko/commit/32deb43629cfcb2dd0242e242c55fd890e4ca363) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when a tags API template lazily imports a class API tag, instead of throwing `ReferenceError` at first render.

- Updated dependencies [[`15b32e4`](https://github.com/marko-js/marko/commit/15b32e4102bece016e1a707c37dda2acb4de0a7c), [`242877d`](https://github.com/marko-js/marko/commit/242877d37a7e8bd48c0bf130f6aa2a0f8d4546da)]:
  - @marko/compiler@5.42.2

## 6.3.43

### Patch Changes

- [#4002](https://github.com/marko-js/marko/pull/4002) [`0ecd0a2`](https://github.com/marko-js/marko/commit/0ecd0a2584e51438a36e516d6ac391893c35218e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Separate a template's static text edges so they cannot merge with a parent's adjacent text into a single DOM node, which desynchronized the client-side walk and left later accessors undefined.

## 6.3.42

### Patch Changes

- [#4000](https://github.com/marko-js/marko/pull/4000) [`cda5ae4`](https://github.com/marko-js/marko/commit/cda5ae47ab9786d0291a9af0d0296db271b5c942) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix the published `./tags-html` subpath export, which was dropped from the production `exports` map, breaking Marko 5's global HTML/SVG type declarations for consumers.

## 6.3.41

### Patch Changes

- [#3995](https://github.com/marko-js/marko/pull/3995) [`2a4fe2e`](https://github.com/marko-js/marko/commit/2a4fe2ed54a7e3a5fc559ba589d75370a91629f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A render-time hoist of a tag-variable alias no longer emits an undeclared `$name_getter`; it calls `_hoist_read_error` like other illegal hoist reads.

- [#3997](https://github.com/marko-js/marko/pull/3997) [`d3ded54`](https://github.com/marko-js/marko/commit/d3ded5496cf092525a81459cf4e7f31561ffbecf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume a Class-API parent's direct inline event handlers on a Tags-API child, including under a split parent. They previously serialized as a noop, so a split parent's handler never fired and the rest only worked once the parent rerendered.

- [#3999](https://github.com/marko-js/marko/pull/3999) [`cb6e6f4`](https://github.com/marko-js/marko/commit/cb6e6f44013e9878f60c55c6bd096898db93a7df) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Improve types for Marko 5 w/ interop

## 6.3.40

### Patch Changes

- [#3990](https://github.com/marko-js/marko/pull/3990) [`c425ea9`](https://github.com/marko-js/marko/commit/c425ea93ef17cc1e525b9cafcf61754bc44243cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A streamed `<try>` placeholder with state now resumes as its own branch: its scopes ship with the flush that registers its effects (so lifecycles see their input), and swapping the body in destroys it — its listeners and effects no longer outlive it.

- [#3991](https://github.com/marko-js/marko/pull/3991) [`a909c03`](https://github.com/marko-js/marko/commit/a909c036555f6abedaf8c02a9636921dd8ac59d1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Hoist a single `$global` read per template in HTML output so deferred callbacks close over the value instead of throwing when the render chunk is gone.

## 6.3.39

### Patch Changes

- [#3986](https://github.com/marko-js/marko/pull/3986) [`e9ea619`](https://github.com/marko-js/marko/commit/e9ea619b8085984b008f53541d3d0853f8d6fedc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a derived value computed only from closures inside a branch (`<if>`, `<for>`) rendering one update late when the same event also updated an input of the tag that consumes it.

## 6.3.38

### Patch Changes

- [#3979](https://github.com/marko-js/marko/pull/3979) [`afefa51`](https://github.com/marko-js/marko/commit/afefa512d9b26ed7b09ba2bc64b3d936fb3fa56b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix scope slot collision when a controllable `<let>` binding is pruned

- [#3982](https://github.com/marko-js/marko/pull/3982) [`1c970de`](https://github.com/marko-js/marko/commit/1c970de9e84a5b160be309311d9a2120d95034fd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a streamed `<await>` whose body arrives before the page's entry module has run (a slow bundle, or a promise that settles right after its `@placeholder` flushed) throwing `Cannot read properties of null (reading 'insertBefore')` during resume when the placeholder held stateful content. The reorder runtime now parks the swapped-out placeholder in a detached holder instead of removing its nodes one by one, so markers the walker already collected still resolve.

## 6.3.37

### Patch Changes

- [#3963](https://github.com/marko-js/marko/pull/3963) [`ccbbb79`](https://github.com/marko-js/marko/commit/ccbbb7986e376b12d047b54f0c661189eb6828f0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Coalesce same-turn async render completions into one microtask.

- [#3960](https://github.com/marko-js/marko/pull/3960) [`78933cf`](https://github.com/marko-js/marko/commit/78933cff36c00b15a14b40992540d5dd72d69d86) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid scheduling empty template setup functions in the browser runtime.

- [#3969](https://github.com/marko-js/marko/pull/3969) [`3bc0ffc`](https://github.com/marko-js/marko/commit/3bc0ffc28d58b634b0e67ab07491faf5b82907f1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Tree-shake scope teardown's abort and subscription sweeps out of pages that use neither `$signal` nor closure subscriptions.

- [#3971](https://github.com/marko-js/marko/pull/3971) [`7181dcf`](https://github.com/marko-js/marko/commit/7181dcf71917cd8758a1695baffcb84651b30411) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Tree-shake the resume visit retention out of pages without lazy tags.

- [#3964](https://github.com/marko-js/marko/pull/3964) [`c95c498`](https://github.com/marko-js/marko/commit/c95c49899557c539f523911ba94d56a52ea962f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce client runtime retained by controlled form inputs.

- [#3962](https://github.com/marko-js/marko/pull/3962) [`e3de653`](https://github.com/marko-js/marko/commit/e3de653cfbbbd36639ce3a3805b7b7f0c995c09b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid emitting closest-branch resume metadata for scopes that are not serialized.

- [#3966](https://github.com/marko-js/marko/pull/3966) [`3fc3c46`](https://github.com/marko-js/marko/commit/3fc3c46e1d9bbd16055697f34fac8860ee850b43) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce compile time for templates with many intersecting bindings.

## 6.3.36

### Patch Changes

- [#3952](https://github.com/marko-js/marko/pull/3952) [`ed10b25`](https://github.com/marko-js/marko/commit/ed10b2568e9afcf92f2cfea88419167261322253) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a source-located error when `await` is used directly in a non-async shorthand attribute method.

- [#3955](https://github.com/marko-js/marko/pull/3955) [`e5d18a8`](https://github.com/marko-js/marko/commit/e5d18a8d806cf2e7b0cf7473dc668407b07eb9dd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render dynamic style tags inside SVG elements without throwing during client rendering.

- [#3924](https://github.com/marko-js/marko/pull/3924) [`4f73ac2`](https://github.com/marko-js/marko/commit/4f73ac2abf4e00c43daab235a8854b540d694be8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a value-carrying dynamic `<select>` through the same path as every other dynamic tag, so its body claims a branch that resume can tear down, and write the controlled type and handler when such a `<select>` has no body.

- [#3937](https://github.com/marko-js/marko/pull/3937) [`61c3723`](https://github.com/marko-js/marko/commit/61c3723f22509a5bb03ee41b8e34305b5c4197bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Initialize the tag variable for a dynamic tag that resolves to a native tag name, in both client render and resume.

- [#3953](https://github.com/marko-js/marko/pull/3953) [`614d438`](https://github.com/marko-js/marko/commit/614d4382021d4c2b3f2b479fb9461fac9474a008) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow tag variables to reference themselves from deferred functions in their own attributes.

- Updated dependencies [[`56f226d`](https://github.com/marko-js/marko/commit/56f226d2049d22cb0ef65a36c358dcc9feba1881), [`672c5e1`](https://github.com/marko-js/marko/commit/672c5e1af789dc34bd62cd1f1067d90dbac01cbc)]:
  - @marko/compiler@5.42.1

## 6.3.35

### Patch Changes

- [#3882](https://github.com/marko-js/marko/pull/3882) [`fdf0908`](https://github.com/marko-js/marko/commit/fdf09086db53d6b7191c44f4b59f438993d05b27) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error at compile time when assigning to an attribute tag `<for>` parameter instead of emitting a handler that throws at runtime.

- [#3875](https://github.com/marko-js/marko/pull/3875) [`c25815c`](https://github.com/marko-js/marko/commit/c25815cf249320318beb9c92eed789d8915cbaa8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support two-way binding a destructured value with a computed string-literal key, and give a real diagnostic when the computed key is dynamic.

- [#3884](https://github.com/marko-js/marko/pull/3884) [`665acbe`](https://github.com/marko-js/marko/commit/665acbe844f7c80b7eeb6c304a1af30c113c685e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error when binding `value` on an input whose type is attribute-backed (checkbox, radio, hidden, button, submit, reset, image) — at compile time when the type is statically known, and as a dev-mode runtime error otherwise.

- [#3920](https://github.com/marko-js/marko/pull/3920) [`f178619`](https://github.com/marko-js/marko/commit/f178619dbf8b171c181f7ce045e35267a3130b72) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Re-render a dynamic tag when it switches between two instances of the same content, which previously kept rendering the first instance's state because every instance of a content section shares one renderer id.

- [#3893](https://github.com/marko-js/marko/pull/3893) [`62416a3`](https://github.com/marko-js/marko/commit/62416a3c2b23a80e23da1d37116ce66390754ef0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a dynamic tag with a tag variable throwing when its value changes from rendered to falsy; the tag variable now also clears on teardown.

- [#3880](https://github.com/marko-js/marko/pull/3880) [`69fe9be`](https://github.com/marko-js/marko/commit/69fe9be5ce8002efb92584eb3924dbb5da4f691d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve the `<tag-name>` import shorthand in `export ... from` declarations.

- [#3909](https://github.com/marko-js/marko/pull/3909) [`a59fdb1`](https://github.com/marko-js/marko/commit/a59fdb16aec92b0517f5d3e162e21b71017f3589) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Raise a compile error when a `for...of`/`for...in` assigns to a tag variable; it previously compiled to a silent scope write that never triggered a re-render.

- [#3922](https://github.com/marko-js/marko/pull/3922) [`64f3242`](https://github.com/marko-js/marko/commit/64f3242ae94d968b2b15036089fa6c2dab9590da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Pass arguments through to a `<const>` function that is called before it is declared; every argument was previously dropped, so the target ran with `undefined` parameters and no warning.

- [#3901](https://github.com/marko-js/marko/pull/3901) [`f35426b`](https://github.com/marko-js/marko/commit/f35426b02c23d9e0f325f1316a003529169869f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Mint `<id>`'s fallback once per scope so a nullish `value=` no longer produces a new id on every update.

- [#3917](https://github.com/marko-js/marko/pull/3917) [`c6aa064`](https://github.com/marko-js/marko/commit/c6aa064c3eec076458a53f327928484246dfa276) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report `checked` combined with `valueChange` on an `<input>` as mutually exclusive, instead of a serialization error on the server and a handler-type error on the client.

- [#3883](https://github.com/marko-js/marko/pull/3883) [`d778608`](https://github.com/marko-js/marko/commit/d7786082d95fdeca0b86b9f425b397e088c85f2d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the `value` attribute for a void controllable input value on the client, matching server output.

- [#3919](https://github.com/marko-js/marko/pull/3919) [`ed76398`](https://github.com/marko-js/marko/commit/ed763980df6b844044d1ec0cdbdffc0a82b9caad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn in development when a server-rendered lazy `load` trigger cannot find its selector and the module is fetched immediately, matching the warning the client already emits.

- [#3918](https://github.com/marko-js/marko/pull/3918) [`42e92a5`](https://github.com/marko-js/marko/commit/42e92a51924dd43335e2c20457262cc7591fb6cb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<let>` dropping `undefined` from an explicitly typed value, so `<let/x=undefined as Foo | undefined>` can be reassigned `undefined` again.

- [#3908](https://github.com/marko-js/marko/pull/3908) [`26591f9`](https://github.com/marko-js/marko/commit/26591f929f82058520453eaae531fc0a0ad4d141) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Coerce a tag variable to a number when applying `++`/`--`, so a string-valued `<let>` increments numerically instead of concatenating.

- [#3894](https://github.com/marko-js/marko/pull/3894) [`1134342`](https://github.com/marko-js/marko/commit/1134342e6a0e57f954b9a6a58842c4d8ebc2da22) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Mark split class/style item writes as pure so a single-consumer derived binding compiles to a plain function instead of a `_const` signal with a scope slot.

- [#3895](https://github.com/marko-js/marko/pull/3895) [`eff2d42`](https://github.com/marko-js/marko/commit/eff2d420dec3cc63a74ad1b1f46605d47f8ba3fd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Emit registered-function factories as const arrows so the minifier can fold them into their `_resume` registration call.

- [#3886](https://github.com/marko-js/marko/pull/3886) [`a3fcc6b`](https://github.com/marko-js/marko/commit/a3fcc6bfb036440347e11cb0cdbc85b55519cc9c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add `pipe`, `toString`, `catch`, and `finally` to the internal `RenderedTemplate` type, matching the published `Marko.RenderedTemplate` and the server implementation.

- [#3899](https://github.com/marko-js/marko/pull/3899) [`2d9160c`](https://github.com/marko-js/marko/commit/2d9160cf54ae5b24eb0aa9db8c8bc062b3094575) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Forward `restOffset` when an array rest destructures into a nested pattern or is aliased through a tag variable, fixing silently wrong values in DOM output.

- [#3872](https://github.com/marko-js/marko/pull/3872) [`590e117`](https://github.com/marko-js/marko/commit/590e1174be96dba1cc0f7e4632d05b631d8a5159) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error on a `<style>` interpolation inside an unquoted `url()` instead of silently emitting invalid CSS.

- [#3898](https://github.com/marko-js/marko/pull/3898) [`0b4302d`](https://github.com/marko-js/marko/commit/0b4302d367c3d4d0467f824188ff950af196127b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Emit a custom tag's HTML render call after its attribute tag statements, fixing a ReferenceError when a tag with a tag variable collects attribute tags under control flow.

- [#3879](https://github.com/marko-js/marko/pull/3879) [`710d920`](https://github.com/marko-js/marko/commit/710d920bc2e5d9d9b85d87f27a45bd4528836857) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Detect "template within a tags directory" from the taglib finder's discovered directories, so a package itself named `tags` can still contain Class API templates.

- [#3897](https://github.com/marko-js/marko/pull/3897) [`8bef87f`](https://github.com/marko-js/marko/commit/8bef87f708e79c0f240ab596bf6171f87fa2ad8f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape carriage returns in server-rendered text content (including `<textarea>` values and `<title>`) so the parsed result matches client rendering.

- [#3888](https://github.com/marko-js/marko/pull/3888) [`c095873`](https://github.com/marko-js/marko/commit/c095873f74b91ead5b97b655bdf002e6b61ef618) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve debug "Unable to serialize" errors: restore variable names and locations for escaped keys and values inside Maps/Sets/generators, and name the offending controllable handler attribute or spread instead of printing internal accessors.

- [#3896](https://github.com/marko-js/marko/pull/3896) [`e2eb956`](https://github.com/marko-js/marko/commit/e2eb95635b784899cbcfc8ae7362b07eb2f0ff1a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only register a tag variable's `_var_resume` when the child scope actually serializes, dropping dead registrations from DOM output.

- Updated dependencies [[`011ce07`](https://github.com/marko-js/marko/commit/011ce0795de8d2012f0f0babd0929e80fe28ad2a), [`4adcb25`](https://github.com/marko-js/marko/commit/4adcb25996368d3e456c6ad25d7af7fadbeaa2da), [`e03de1a`](https://github.com/marko-js/marko/commit/e03de1a9d3bb01c2440e19e9be5216fc3097342c), [`f0650fe`](https://github.com/marko-js/marko/commit/f0650fe1b5d8d3c061ce3af7ac5ab01eed90417b), [`ab2d7c9`](https://github.com/marko-js/marko/commit/ab2d7c90d4ee19d57f2f09dcf9e0a38fa78950bc), [`710d920`](https://github.com/marko-js/marko/commit/710d920bc2e5d9d9b85d87f27a45bd4528836857), [`3c2b628`](https://github.com/marko-js/marko/commit/3c2b628618bed8aef684913eefaa827e75ad5f3b)]:
  - @marko/compiler@5.42.0

## 6.3.34

### Patch Changes

- [#3822](https://github.com/marko-js/marko/pull/3822) [`352bca2`](https://github.com/marko-js/marko/commit/352bca22ee2e9312e27d8530ea67fab6c01fc337) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Single-letter camelCase event attributes (`onX`) now compile as event handlers, matching the runtime's event detection.

- [#3866](https://github.com/marko-js/marko/pull/3866) [`0eced38`](https://github.com/marko-js/marko/commit/0eced38e4a50c1ce3923fe43514b8b1931c02dfe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Page asset tags are now emitted after a leading `<!doctype>`; a page entry without a literal `<head>` previously wrote them ahead of the doctype, silently putting the document in quirks mode.

- [#3858](https://github.com/marko-js/marko/pull/3858) [`7799b0a`](https://github.com/marko-js/marko/commit/7799b0a0f8f749e8f52d7d5d3ee4c6fc25df20ab) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Carriage returns in server-rendered attribute values are now escaped as `&[#13](https://github.com/marko-js/marko/issues/13);`; the HTML parser previously normalized them to line feeds, diverging from client rendering.

- [#3841](https://github.com/marko-js/marko/pull/3841) [`dde49dd`](https://github.com/marko-js/marko/commit/dde49dd37248addc67043aa89ea561dd5db1d308) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A checkbox controlled through a spread `checkedValue` alongside static attributes no longer unchecks when unrelated state updates; the stale-attribute removal now recognizes `checkedValue` as owning `checked`, matching full spreads.

- [#3839](https://github.com/marko-js/marko/pull/3839) [`3cc6b1c`](https://github.com/marko-js/marko/commit/3cc6b1c484efee2916b8d2df2cb82c53ca72b956) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Mixing refined and plain bound attributes on the same variable (`value:parseInt:=x` and `value:=x`) now generates a change handler per refinement instead of reusing the first one for all.

- [#3819](https://github.com/marko-js/marko/pull/3819) [`9cb5d2a`](https://github.com/marko-js/marko/commit/9cb5d2a3af62985da40c7ec82cbb5370de0a6286) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Align cheatsheet.md prose with the documentation style guidelines (sentence-case emphasis, short headings, no em-dashes); content unchanged.

- [#3835](https://github.com/marko-js/marko/pull/3835) [`3e69b12`](https://github.com/marko-js/marko/commit/3e69b1220010e99f496d115e58009073341598e7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - An empty key in a class object (`class={ "": cond }`) no longer throws on client render; it is dropped, matching server rendering.

- [#3837](https://github.com/marko-js/marko/pull/3837) [`d13cc15`](https://github.com/marko-js/marko/commit/d13cc1576fb47d6d688873b71868c8c6e4e2baf7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A control-flow branch whose entire markup is an `Object.prototype` member name (e.g. bare text `constructor`) no longer crashes client rendering; the clone cache key is prefixed so inherited properties can't collide.

- [#3860](https://github.com/marko-js/marko/pull/3860) [`ae57723`](https://github.com/marko-js/marko/commit/ae57723363613abd65e1b8873d604875e241ba8b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Caret restoration in controlled inputs now handles astral letters and digits (CJK Extension B, math alphanumerics, ...); previously the cursor jumped to the end of the value on edits near them.

- [#3843](https://github.com/marko-js/marko/pull/3843) [`877f821`](https://github.com/marko-js/marko/commit/877f821dc77d8d841c354687bae49de1b637a221) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A custom tag invoked with arguments and a body (`<my-tag("a")>hi</my-tag>`) is now a compile error instead of silently dropping the body; dynamic tags still allow arguments with fallback content.

- [#3863](https://github.com/marko-js/marko/pull/3863) [`5f8f1b5`](https://github.com/marko-js/marko/commit/5f8f1b5314f5e9e42682d948f472e642afc93a2b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reusing a value that was serialized as a deferred `Map`/`Set` member (e.g. a member of a circular collection) in a later stream flush no longer crashes the serializer.

- [#3825](https://github.com/marko-js/marko/pull/3825) [`f1b18db`](https://github.com/marko-js/marko/commit/f1b18db9598ea21a185b2dc2645dc07462d38c2e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Events whose type collides with a `Function` property (`on-name`, `on-length`, …) now register their delegated listener instead of silently never firing.

- [#3829](https://github.com/marko-js/marko/pull/3829) [`295b86e`](https://github.com/marko-js/marko/commit/295b86e3b5c580800b4c7a167a5169417b42dbce) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Debug builds now resume event handlers on camelCase dynamic native tags (e.g. a dynamic `<linearGradient>` inside `<svg>`); the debug element accessor casing previously disagreed between server and resume, leaving handlers silently dead.

- [#3832](https://github.com/marko-js/marko/pull/3832) [`f1aa0ec`](https://github.com/marko-js/marko/commit/f1aa0ec62126d91f752b47a284894768bb410206) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - State read by event handlers spread onto a dynamic tag from a `<const>` now serializes for resume; previously the handlers were wired after resume but read their state as `undefined`.

- [#3868](https://github.com/marko-js/marko/pull/3868) [`6adab5a`](https://github.com/marko-js/marko/commit/6adab5a8b57d8c8da38350fdaf142a8b00f07542) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a client-side crash or destroyed sibling elements when a template contains a placeholder that statically evaluates to an empty string (e.g. `${""}` or `${NaN}`): it rendered no text but still claimed a walk step, shifting every later step in the section by one.

- [#3817](https://github.com/marko-js/marko/pull/3817) [`647d520`](https://github.com/marko-js/marko/commit/647d5207e69795b13a370ef730c223cd06b40ea8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reading `event.currentTarget` in a native tag event handler is now a type error whose message points at the handler's second parameter (the typed element), since event delegation makes `currentTarget` unusable at runtime.

- [#3791](https://github.com/marko-js/marko/pull/3791) [`de3bb9f`](https://github.com/marko-js/marko/commit/de3bb9f9839aaefce1de840497ee9cf09294e356) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix dead markojs.com links in compile errors and editor autocomplete: `/docs/syntax/` URLs now point at the language reference, and core-tag anchors account for headings that differ from the tag name.

- [#3811](https://github.com/marko-js/marko/pull/3811) [`80edc6a`](https://github.com/marko-js/marko/commit/80edc6a30a892b30ec13c876c90f8905057e15b3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `Sorted.isSuperset` rejecting valid supersets, and give controllable change handlers (including on dynamic tags) their own serialize reasons so their functions stay registered now that intersection pruning is accurate. Bound native inputs serialize slightly less, and computed bound attributes (`value:=state[key]`) now register their handlers.

- [#3823](https://github.com/marko-js/marko/pull/3823) [`0fd5689`](https://github.com/marko-js/marko/commit/0fd568996ecb6887cac4f11a3fd8b49a5ca35d65) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A falsy `<for by>` value (e.g. `by=cond && "id"`) now means "no key" in the browser runtime, matching server rendering, instead of throwing `by is not a function` on update.

- [#3844](https://github.com/marko-js/marko/pull/3844) [`de8fb5f`](https://github.com/marko-js/marko/commit/de8fb5ffdaa06a8c6f409bf958cbe0a26992857f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reading a loop parameter anywhere in a `<for by=...>` expression (e.g. `by=item.id`) is now a compile error with a code frame, instead of compiling clean and throwing a `ReferenceError` at first render.

- [#3820](https://github.com/marko-js/marko/pull/3820) [`9567e06`](https://github.com/marko-js/marko/commit/9567e069d5057b2347da6bef42b560da4efd5e8c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Debug builds now error when a `<for>` tag's `from` or `step` attribute is a non-number, instead of silently concatenating indices.

- [#3824](https://github.com/marko-js/marko/pull/3824) [`90d9630`](https://github.com/marko-js/marko/commit/90d9630b5011ada21760d94298f259bee9c18310) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Debug server rendering now validates spread attributes the same way the browser runtime does: invalid attribute names error even with void values, and mutually exclusive controllable attributes split across a spread and static attributes are reported.

- [#3854](https://github.com/marko-js/marko/pull/3854) [`ede4050`](https://github.com/marko-js/marko/commit/ede405011a12be18810bb2b4b32126ff74f1f8f0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `<if value=cond>`, `<else-if value=cond>` and `<show value=cond>` now compile like the `=` shorthand, matching every other core tag's handling of the written-out attribute.

- [#3865](https://github.com/marko-js/marko/pull/3865) [`1f67f47`](https://github.com/marko-js/marko/commit/1f67f4766cfc1990d1164acf0085d7e748b773ac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A streaming sink that throws (e.g. a client disconnect mid-write) no longer degrades progressive streaming for other renders in flight on the same server.

- [#3857](https://github.com/marko-js/marko/pull/3857) [`2505756`](https://github.com/marko-js/marko/commit/2505756888a52a781f4dea299db237ef42ec58df) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A native tag whose `content=` attribute evaluates statically (e.g. `<div content=undefined/>`) no longer aborts the browser-output compile with an internal error.

- [#3760](https://github.com/marko-js/marko/pull/3760) [`efe38e8`](https://github.com/marko-js/marko/commit/efe38e8f8a8103341be3d91764582609a0c0a2f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report the underlying error when serialization fails while flushing a Class-API page that renders Tags-API content, instead of emitting a resume script that fails in the browser as `M is not defined`.

- [#3834](https://github.com/marko-js/marko/pull/3834) [`ae8e0f4`](https://github.com/marko-js/marko/commit/ae8e0f41a00e7eb65f23b8a93739f84318ba8633) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix children consuming input only through a rest pattern or direct alias: their input groups now map their real feeders (restoring resume serialization for fed values), and the generated `$input` alias export no longer references its target before declaration.

- [#3772](https://github.com/marko-js/marko/pull/3772) [`c72635d`](https://github.com/marko-js/marko/commit/c72635d5e53fead2924825397a972059d6c6c94a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of undefined (reading 'serializeState')` crash when a Class-API component rendering Tags-API content is rendered directly — through `renderToString` or `@marko/testing-library` — rather than as a page with `<init-components>`.

- [#3838](https://github.com/marko-js/marko/pull/3838) [`ce12ada`](https://github.com/marko-js/marko/commit/ce12ada02d73358f961f117a7ce53ff36870dda7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Registered object/class methods with computed or static keys now keep those flags in browser output; a computed-key handler previously lowered to a literal key and silently wired nothing.

- [#3830](https://github.com/marko-js/marko/pull/3830) [`14f004b`](https://github.com/marko-js/marko/commit/14f004ba8933d0be46b0ede7e2effb7108878534) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume-only pages containing a dynamic native tag with spread attributes no longer crash during hydration: `_resume_dynamic_tag` now enables branch visit processing, which the bundler could previously tree-shake away along with `_dynamic_tag`.

- [#3859](https://github.com/marko-js/marko/pull/3859) [`1b9348b`](https://github.com/marko-js/marko/commit/1b9348ba0ab7e64cdbcd31899c0a56b69a0f1457) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resume registration ids are now unambiguous; previously two same-named tag variables (e.g. two `<div/x>` element refs) or bindings with `_`-joined names could share one id, silently resolving to the wrong value after resume.

- [#3826](https://github.com/marko-js/marko/pull/3826) [`eab1c0b`](https://github.com/marko-js/marko/commit/eab1c0b9457762ee063150bd6d5ecdc224ca7b19) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A `<return valueChange>` that becomes falsy now revokes the tag-variable change handler, so later parent assignments are readonly (debug error / no-op) instead of silently mutating through the stale handler.

- [#3821](https://github.com/marko-js/marko/pull/3821) [`b27066f`](https://github.com/marko-js/marko/commit/b27066f863062c93142813058565535cf8445075) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A duplicate `value`/`valueChange` attribute on `<return>` is now a compile error instead of producing code that throws a `ReferenceError` at render time.

- [#3800](https://github.com/marko-js/marko/pull/3800) [`2a1552e`](https://github.com/marko-js/marko/commit/2a1552e97cc263055b1776cc31dbee5f0b454bb4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reword the tag-variable compile errors in the reference tracker to name the variable and link the docs — including the former "Cannot assign to hoisted tag variable.", which now explains the positional rule.

- [#3813](https://github.com/marko-js/marko/pull/3813) [`45b91f4`](https://github.com/marko-js/marko/commit/45b91f43381789df33fb55ee10803a05f16aac32) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Share the await frame scheduler between `addAwaitCounter` and `_await_promise`, slightly shrinking dom bundles that use `<await>`.

- [#3790](https://github.com/marko-js/marko/pull/3790) [`14475c0`](https://github.com/marko-js/marko/commit/14475c04a82fc8c647c0305921736f3055f61864) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Declare a `types` stub for the `<show>` tag so editors and `mtc` type-check its input like the other core tags.

- [#3850](https://github.com/marko-js/marko/pull/3850) [`6fd0a30`](https://github.com/marko-js/marko/commit/6fd0a30b6405d14a0dbebf5ef9fbfeeeea73b85a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix hydration when the Class runtime initializes before the Tags runtime: a class component rerendering in the browser now forces the tags runtime to resume first, so revived content (`input.renderBody`) and existing tags branches are found instead of crashing with `Invalid dynamic tag value` or discarding server-rendered DOM.

- [#3789](https://github.com/marko-js/marko/pull/3789) [`70b2887`](https://github.com/marko-js/marko/commit/70b28878efe06472f2ec62d8d9e09f6566318512) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Name the actual handler attribute (`checkedChange`, `checkedValueChange`, `openChange`, …) in the server-side controllable debug assertion instead of always reporting `valueChange`.

- [#3828](https://github.com/marko-js/marko/pull/3828) [`d0a2946`](https://github.com/marko-js/marko/commit/d0a29466eabb9964003587202245b3b60ecd2f78) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - The `load` import attribute is now stripped from compiled HTML output; unbundled server modules previously kept `with { load: ... }`, which Node rejects at import time.

- [#3852](https://github.com/marko-js/marko/pull/3852) [`014a6ad`](https://github.com/marko-js/marko/commit/014a6add350615fbb3ca948edb7e0b84c3df9cc3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Type stub fixes for editors and `@marko/type-check`: valueless `<let/x/>` type-checks, `<html-comment>`/`<html-script>`/`<html-style>` tag variables type as element getters, and `<try>`'s `@catch` parameter is `any` so reading `err.message` is clean.

- [#3855](https://github.com/marko-js/marko/pull/3855) [`61c333d`](https://github.com/marko-js/marko/commit/61c333db2b31c03278d4629bb5156f63ad47d783) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape sequences in a template-literal tag name (e.g. `` <${`h\x31`}> ``) are now decoded instead of reaching the emitted markup verbatim.

- [#3797](https://github.com/marko-js/marko/pull/3797) [`f01d949`](https://github.com/marko-js/marko/commit/f01d949adbb318e6b6a61af0181a547e0833ce32) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error at compile time when a `<try>` receives an attribute tag other than `<@placeholder>`/`<@catch>`, with a near-miss suggestion — a typo previously compiled clean and silently dropped the pending/error UI.

- [#3806](https://github.com/marko-js/marko/pull/3806) [`8398441`](https://github.com/marko-js/marko/commit/8398441c256227c57a0a16e8821b49c5faee0cd0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Validate the `load` import attribute (trigger syntax and import specifiers) even when `linkAssets` is not configured, instead of silently falling back to an eager import.

- [#3782](https://github.com/marko-js/marko/pull/3782) [`b99657e`](https://github.com/marko-js/marko/commit/b99657e47cbeb747ab68795455c84ed110a3bd02) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn in debug builds when a `NaN` or bigint `0n` text or style value is silently dropped from the output.

- [#3796](https://github.com/marko-js/marko/pull/3796) [`3ceed71`](https://github.com/marko-js/marko/commit/3ceed719c88f28c3f8354bab9851d8a5badde6b4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn at compile time when a `<script>` body returns a cleanup function, which is discarded; point at `$signal.onabort` and `<lifecycle onDestroy>`.

- Updated dependencies [[`4bc0479`](https://github.com/marko-js/marko/commit/4bc0479104006a6d6593a6127d5e9174ece1879c), [`877f821`](https://github.com/marko-js/marko/commit/877f821dc77d8d841c354687bae49de1b637a221), [`1a881a5`](https://github.com/marko-js/marko/commit/1a881a5dbd69c76c4cd1eda0480a16b286931cfc), [`97ab05e`](https://github.com/marko-js/marko/commit/97ab05e39f5cb0010da1591413558d333f27e6a6), [`eb25d4c`](https://github.com/marko-js/marko/commit/eb25d4ce19d698ea22c702b1a20aa4855f7562c8), [`05f3a1a`](https://github.com/marko-js/marko/commit/05f3a1a56af8538d9bb0545452143c8aba19b6e3), [`798521c`](https://github.com/marko-js/marko/commit/798521c3315316214c8cbec0aba40bb6a5f6c6d5)]:
  - @marko/compiler@5.41.18

## 6.3.33

### Patch Changes

- [#3748](https://github.com/marko-js/marko/pull/3748) [`f8b0a57`](https://github.com/marko-js/marko/commit/f8b0a574da56aced8c4683eae27cc6154e2f3356) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop exporting the internal `forOfBy`, `forInBy` and `forStepBy` loop-key helpers from the html runtime entry. Generated code has not referenced them since loop keying moved into the runtime.

- [#3759](https://github.com/marko-js/marko/pull/3759) [`42c88b0`](https://github.com/marko-js/marko/commit/42c88b034244feed3b4220a63937fd2a62c67c9b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow a Class-API parent to pass an inline function prop (`<tags-child onChange() {...}/>`) to a Tags-API child: it previously failed to serialize, breaking hydration for the whole page.

- [#3759](https://github.com/marko-js/marko/pull/3759) [`42c88b0`](https://github.com/marko-js/marko/commit/42c88b034244feed3b4220a63937fd2a62c67c9b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `Cannot read properties of undefined (reading 'serializeState')` crash when a Class-API page serializes a component whose event handler was bridged from a Tags-API ancestor.

- [#3743](https://github.com/marko-js/marko/pull/3743) [`91f8fe7`](https://github.com/marko-js/marko/commit/91f8fe777716d96e9314fe8afb0d8971936a75a0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop emitting a resume branch start marker for an `<if>` that renders no branch, or a dynamic tag that resolves to nothing. The stray marker shifted an enclosing branch's range, so after resume that branch's content was left in the DOM instead of being removed or was duplicated when re-rendered.

- [#3745](https://github.com/marko-js/marko/pull/3745) [`1b22357`](https://github.com/marko-js/marko/commit/1b22357f1e2024a21e91379494bd958eb2748fac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Clarify the dynamic `<style>` placement warning, document the `Marko.Global` augmentation path for typing `$global`, cover `static` and the `<let>`-as-a-formula pitfall in the cheat sheet, and mark the four compiler options that only the Marko 5 translator implements.

- [#3738](https://github.com/marko-js/marko/pull/3738) [`69fe794`](https://github.com/marko-js/marko/commit/69fe7940bf12f70175d22a209b75ccb4c88924ca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Close the target stream when a render piped with `pipe()` aborts, so an aborted render no longer strands a transform sink such as gzip.

- Updated dependencies [[`1b22357`](https://github.com/marko-js/marko/commit/1b22357f1e2024a21e91379494bd958eb2748fac)]:
  - @marko/compiler@5.41.17

## 6.3.32

### Patch Changes

- [#3722](https://github.com/marko-js/marko/pull/3722) [`f9d8c86`](https://github.com/marko-js/marko/commit/f9d8c8603279f39f9036423fcfcf010e31fee182) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor the translator to record the client template and walk data during analysis as a per-section stream that each output resolves. Compiled output is unchanged.

- [#3727](https://github.com/marko-js/marko/pull/3727) [`3ed22ad`](https://github.com/marko-js/marko/commit/3ed22ad9a70002933149664c4667bc5ca58236f1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Cheat sheet: correct the `$global` note (a non-allow-listed read after resume is `undefined`, it does not throw), document `<return>` as the child-to-parent value channel, and promote the tag-closing `>` in an attribute value to its own rule.

- [#3713](https://github.com/marko-js/marko/pull/3713) [`057b043`](https://github.com/marko-js/marko/commit/057b043e7bdba9a7383cbac3030638c4248683d2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add tree-shakable runtime feature modules (`*.feat.ts`) built as extra entries of the dom/html runtime bundles, and move catch and controllable enablement into them.

- Updated dependencies [[`34d8679`](https://github.com/marko-js/marko/commit/34d8679a780635abb3439777e591d28dad36c0ad)]:
  - @marko/compiler@5.41.16

## 6.3.31

### Patch Changes

- [#3705](https://github.com/marko-js/marko/pull/3705) [`10e6b9d`](https://github.com/marko-js/marko/commit/10e6b9df0e49da33ac20cc473f038a072672afb8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Walk cloned templates with direct node traversal instead of a `TreeWalker`, speeding up branch creation.

## 6.3.30

### Patch Changes

- [#3704](https://github.com/marko-js/marko/pull/3704) [`96c0ba3`](https://github.com/marko-js/marko/commit/96c0ba389c08c00a617f66cf4d8298554c8323db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move nodes directly into a detached parent instead of staging them in a `DocumentFragment`, speeding up building and tearing down keyed lists.

- [#3698](https://github.com/marko-js/marko/pull/3698) [`09e51a1`](https://github.com/marko-js/marko/commit/09e51a1ce5763e2bb986ff2e3bee5f450f5d0866) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop the per-scope `AbortController` behind closure subscriptions, cutting the cost of building and tearing down keyed lists.

## 6.3.29

### Patch Changes

- [#3685](https://github.com/marko-js/marko/pull/3685) [`ab06701`](https://github.com/marko-js/marko/commit/ab067010d2dc87559fa9833369f55beb4569696b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a default export in a template as a compile error. The template is compiled into the module's default export, so a second one silently produced a module with two.

- [#3675](https://github.com/marko-js/marko/pull/3675) [`dcc9ffb`](https://github.com/marko-js/marko/commit/dcc9ffb0ae01fefb049b55b28e97c631ce748a94) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Give `<show>` an explicit end marker so control flow in its body cannot invalidate the range, which previously removed unrelated siblings, left the toggle stuck, or crashed on reveal.

- [#3684](https://github.com/marko-js/marko/pull/3684) [`160d81d`](https://github.com/marko-js/marko/commit/160d81dccb123325218c8ca5aa9707d871e39e90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when a `<show>` is a direct child of a table or select element, where its hidden-content wrapper was discarded by the HTML parser and the content rendered instead of being hidden.

- [#3685](https://github.com/marko-js/marko/pull/3685) [`ab06701`](https://github.com/marko-js/marko/commit/ab067010d2dc87559fa9833369f55beb4569696b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support serializing functions imported from another template. A template that exports a function now reserves a register id for it, and templates that import it share a single generated module that registers it.

- Updated dependencies [[`f47497c`](https://github.com/marko-js/marko/commit/f47497c0e250b60baa0e42db9ba71982ab045c36)]:
  - @marko/compiler@5.41.12

## 6.3.28

### Patch Changes

- [#3673](https://github.com/marko-js/marko/pull/3673) [`8aa1b85`](https://github.com/marko-js/marko/commit/8aa1b853f25b6144602b77b163d2a24a69eb3918) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<meta content=x>` failing to compile. `content` is a real html attribute on `<meta>`, so the check for a `content` attribute on a void tag now only rejects tags that do not declare one.

## 6.3.27

### Patch Changes

- [#3669](https://github.com/marko-js/marko/pull/3669) [`564429a`](https://github.com/marko-js/marko/commit/564429aa58a382e1303bb6bc4769058390313b5b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix attribute tag variable names leaking from an HTML compile into a later DOM compile of the same file, which made output order-dependent and could shadow a generated binding or fail the build with `Duplicate declaration`.

- [#3649](https://github.com/marko-js/marko/pull/3649) [`728b88a`](https://github.com/marko-js/marko/commit/728b88a29fb74af2b5878a5137ef9d939ea2b805) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error for a `content` attribute on a void or text-only native tag. `<input content=x>` and `<textarea content=x/>` previously compiled, emitting the content for the client and silently dropping it on the server, and neither could render it.

- [#3663](https://github.com/marko-js/marko/pull/3663) [`48e290d`](https://github.com/marko-js/marko/commit/48e290d5f5584a65953c9761a2a8783b9c6fd6db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a lazily-loaded custom tag emitting a surplus comment marker, which shifted every later walk step in its section by one. An element with an event handler after a lazy tag bound to the wrong node, throwing `Cannot read properties of undefined` on mount.

- [#3660](https://github.com/marko-js/marko/pull/3660) [`093b693`](https://github.com/marko-js/marko/commit/093b6933c3d2123474356a92129ba66f92e42e90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop markup preceding a controlled `<select>` from being rendered inside its content. Any `<option value>` in that markup — an earlier uncontrolled `<select>`, an `<optgroup>`, a `<datalist>` — was marked `selected` against the controlled select's value on the server, which the client never did.

- [#3668](https://github.com/marko-js/marko/pull/3668) [`ca58e82`](https://github.com/marko-js/marko/commit/ca58e82c0e9abe101e535a341bc937dbfd4df987) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serializing a repeated reference to a value that already has a deferred cycle assignment: Map/Set members resumed as missing and a generator return emitted unparsable output.

- Updated dependencies [[`180251f`](https://github.com/marko-js/marko/commit/180251f7773892e34bf1d2b8cb07dd84d746f121), [`0f2334b`](https://github.com/marko-js/marko/commit/0f2334b946c0286f95e6d2cd660ec18997dee1a0)]:
  - @marko/compiler@5.41.11

## 6.3.26

### Patch Changes

- [#3635](https://github.com/marko-js/marko/pull/3635) [`7a4306b`](https://github.com/marko-js/marko/commit/7a4306bb81920963018e75350852466d368c5b43) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop an attribute tag whose attributes are a lone spread (`<@item ...obj/>`) from mutating the spread object itself, which added `Symbol.iterator` and an internal symbol to the caller's own data and threw on a frozen object.

- [#3637](https://github.com/marko-js/marko/pull/3637) [`fe76065`](https://github.com/marko-js/marko/commit/fe7606506313f10dd9b366f38ef1cb6a70429379) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop a Class-API component rendered at both an inert and an updating call site from inheriting the first call site's `"preserve"` boundary mode, which left the updating one serialized as a component that never re-renders in the browser.

- [#3646](https://github.com/marko-js/marko/pull/3646) [`5e7e830`](https://github.com/marko-js/marko/commit/5e7e830aa1f77f214b437047c5ae611be5d1cfe8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a DOM compile of a template containing a `<define>` with body content whose tag variable is never referenced failing with `Marko internal error: analysis marked this template's setup export as empty but translation produced statements for it.`

- [#3626](https://github.com/marko-js/marko/pull/3626) [`9512e6d`](https://github.com/marko-js/marko/commit/9512e6de8571150d4ab40011f5bd8974a3fab5a1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run `<lifecycle>` `onDestroy` and abort in-flight `$signal` requests when a scope is destroyed outside a render, such as from a mounted template's `destroy()`.

- [#3639](https://github.com/marko-js/marko/pull/3639) [`66c377d`](https://github.com/marko-js/marko/commit/66c377d9c85ebecc6fb40135ae270caa06e448dc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when an `<import>`/`<export>` line holds more than one statement. Every statement after the first was silently discarded, leaving the template referencing an undefined binding at render.

- [#3627](https://github.com/marko-js/marko/pull/3627) [`d69a01b`](https://github.com/marko-js/marko/commit/d69a01bd018fc9718d39d871e52b200e0c0f34f9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `TypeError: Cannot read properties of undefined (reading 'default')` when compiling a template containing `<attrs>` or `<effect>` through `marko/translator`, whose taglib merge dropped the array-form `migrate` hooks those tags declare.

- [#3631](https://github.com/marko-js/marko/pull/3631) [`bbeb2b4`](https://github.com/marko-js/marko/commit/bbeb2b4494bb752c4e8d683051fcf4456ef56c58) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Detect `<attrs>` and `<effect>` as Tags-API markers, so a template whose only Marko 6 signal is one of them is no longer translated as Class API, where the tag is not defined.

- [#3641](https://github.com/marko-js/marko/pull/3641) [`cab904b`](https://github.com/marko-js/marko/commit/cab904bbf925764976fb7ee9beceb01e34ea9eab) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `x ||= …`, `x &&= …` and `x ??= …` on a tag variable crashing the DOM compile with an internal Babel error, and skip the assignment entirely when the operator short circuits.

- [#3647](https://github.com/marko-js/marko/pull/3647) [`75de395`](https://github.com/marko-js/marko/commit/75de395a90106ad0a4361cc870a11f70c99951ab) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Drop `$global` from the input a mounted template's `update` forwards, matching `mount`. A template that spreads its input previously threw `Invalid attribute name: "$global"` on update, since the branch's global is fixed at mount and the property was passed through as an ordinary one.

- [#3634](https://github.com/marko-js/marko/pull/3634) [`c55d6cf`](https://github.com/marko-js/marko/commit/c55d6cf6511475af7288b58601b26e8915e711cf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `SyntaxError` in the resume payload when a serialized generator returns one of its own ancestors, which emitted an assignment with no property to assign to and broke the whole page's resume.

- [#3603](https://github.com/marko-js/marko/pull/3603) [`7a20a61`](https://github.com/marko-js/marko/commit/7a20a618d2d82e9f1a5fa6ce3a592f0cec633f71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep two-way bindings alive when a controllable is declared as a static attribute next to a spread, both at client-render mount and whenever the spread re-runs.

- [#3644](https://github.com/marko-js/marko/pull/3644) [`a6acdde`](https://github.com/marko-js/marko/commit/a6acdde91732964d37f9a71e7418fd65f81357bd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep a `<textarea>` value's leading newline through an SSR render. The HTML parser discards one newline directly after the start tag, so the first line of the value was silently dropped on the server while the client kept it.

- Updated dependencies [[`ded2fd5`](https://github.com/marko-js/marko/commit/ded2fd5c466dfbdf4191793638434dd99d403365), [`3e29e2c`](https://github.com/marko-js/marko/commit/3e29e2c057d0dad921fb69a9315a74d85dd452a1)]:
  - @marko/compiler@5.41.10

## 6.3.25

### Patch Changes

- [#3622](https://github.com/marko-js/marko/pull/3622) [`5df8639`](https://github.com/marko-js/marko/commit/5df86396b96a329c68948db09274505f84f50fa0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only ship the controllable handling a page can actually use, instead of every kind on any page with a spread attribute.

- [#3613](https://github.com/marko-js/marko/pull/3613) [`e91e6a1`](https://github.com/marko-js/marko/commit/e91e6a1d0a2af4190da39e88c7f74fa98757ed08) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Attach a controlled `<select>`/`<details>`/`<dialog>`'s MutationObserver once per element. Reached through spread attributes, the setup script re-runs on every render and attached a new observer each time with no disconnect, so they accumulated for the life of the page and all fired for the same mutation.

- [#3611](https://github.com/marko-js/marko/pull/3611) [`dd3de49`](https://github.com/marko-js/marko/commit/dd3de49f79e97c7fa530dc6545c80a9733a3d93c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop treating `x ?? default` and `x || default` as possibly-nullish. The left operand can only be the result when it is non-nullish (`??`) or truthy (`||`), so the common default idiom `<const/opts = input.opts ?? { … }/>` no longer compiles every member read to an optional chain plus a runtime nullish check. `&&`/`&&=` keep the wider check, since their left operand can be the result.

- [#3615](https://github.com/marko-js/marko/pull/3615) [`197ebe0`](https://github.com/marko-js/marko/commit/197ebe0ae2ee50f2f752e57e409a4b8964936539) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop shipping trailing walk exit codes on content and branch renderers. `_content` strips them before walking, so they were only ever bytes on the wire — 29 walks in the test fixtures drop out entirely.

- [#3617](https://github.com/marko-js/marko/pull/3617) [`b7b758a`](https://github.com/marko-js/marko/commit/b7b758afce62a3d6262106138b65c7b5f10329da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Dismiss a `<try>`'s `@placeholder` when the branch holding a pending `<await>` is destroyed. The resolve handler completed the await counter from inside a queued render, which is dropped once the branch is gone, so the boundary stayed on its placeholder for the life of the page.

- [#3614](https://github.com/marko-js/marko/pull/3614) [`82b66ab`](https://github.com/marko-js/marko/commit/82b66aba37dc6edac157e3b1543108e4a5df6474) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use the whole `next` walk-code range. Codes 87-91 were reserved for it but never emitted, so a run of 20-24 nodes spent a redundant multiplier character (and 200-249 spent two).

## 6.3.24

### Patch Changes

- [#3598](https://github.com/marko-js/marko/pull/3598) [`5b5b9a1`](https://github.com/marko-js/marko/commit/5b5b9a1305a9febbff448255eaed80e56122c6b7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an `<await>` inside a `<for>` throwing on the client. `_await_promise` read the await counter off a branch that `_await_content` had not created yet, since a loop invokes its params before the queued setup that builds the branch, so `<for|item| of=items><await|v|=item.promise>` died with `Cannot read properties of undefined (reading '#AwaitCounter')` on first render. The promise handshake is now deferred and driven by `_await_content`, matching what the non-promise path already did.

- [#3609](https://github.com/marko-js/marko/pull/3609) [`5823328`](https://github.com/marko-js/marko/commit/5823328d8a14ac7e7bad98b4976fab775a0a962f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop writing a dynamic native tag's renderer name into the resume payload in production. Only the debug accessor reads it, so optimized pages paid `R:"<tagname>"` per instance for a field nothing consumes.

- [#3605](https://github.com/marko-js/marko/pull/3605) [`374f228`](https://github.com/marko-js/marko/commit/374f22884723f4202d81bcf2cab1959a871e1b10) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Write scope slot deltas in the resume payload as signed. The writer only emitted a delta when the next scope id was higher than the cursor, so a scope flushed after one with a larger id emitted none at all and its props landed in whichever slot the cursor held. The client already accumulates signed deltas, so only the writer changed.

## 6.3.23

### Patch Changes

- [#3592](https://github.com/marko-js/marko/pull/3592) [`77230ef`](https://github.com/marko-js/marko/commit/77230ef44e5efba557e5b9f163529ce2389ae96c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape a `<script>`/`<style>` body as one string on the server instead of once per interpolation. Their escapers neutralize multi-character tokens (`</script`, `<script`, `<!--`, `</style`), so a token split across adjacent interpolations was seen by neither call: `<html-script>${a}${b}</html-script>` with `a = "<"` and `b = "/script>"` closed the element and let whatever followed be parsed as markup. The same straddle applied at the boundary between static body text and an interpolation. A fully static body is now escaped at build time, so it costs no runtime work.

- [#3596](https://github.com/marko-js/marko/pull/3596) [`f9b04ee`](https://github.com/marko-js/marko/commit/f9b04eec3fdbe9573c38e00926b684cc91eb4344) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Emit one walk step for a run of static text split by a sibling that renders nothing. Adjacent static text merges into a single DOM text node even when a `<const>`, `<let>`, `<script>`, `<lifecycle>`, scriptlet, or import sits between the two runs, but each run still claimed its own step, so every accessor after that point in the section was off by one sibling. A client render then bound to the wrong node, which surfaced as a `TypeError` on the first event handler attach rather than as visibly wrong output.

- Updated dependencies [[`2e09659`](https://github.com/marko-js/marko/commit/2e0965955920da25befee30708f7b05779a8331e)]:
  - @marko/compiler@5.41.9

## 6.3.22

### Patch Changes

- [#3585](https://github.com/marko-js/marko/pull/3585) [`c2a119d`](https://github.com/marko-js/marko/commit/c2a119d8cd512e3923c2964fa95e4c8c8644135d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix event handlers on attribute tags referencing `<for>` loop params

- Updated dependencies [[`2349fdb`](https://github.com/marko-js/marko/commit/2349fdb2e7dee53e19f17dceed75840ede5c3ae4)]:
  - @marko/compiler@5.41.8

## 6.3.21

### Patch Changes

- [#3557](https://github.com/marko-js/marko/pull/3557) [`e6da1fd`](https://github.com/marko-js/marko/commit/e6da1fda3ed4f6af489d8e4fedc71ce59837ca0c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Route a failed lazy input-signal chunk load to the surrounding `<try>@catch` boundary. Previously, when a lazy tag's input chunk rejected on its own (a network-level partial failure, e.g. deploy skew) while its setup chunk resolved, the branch was cloned but never inserted: the `@placeholder` stayed shown forever and `@catch` never fired. The rejection now drives the same boundary as a setup failure.

- [#3570](https://github.com/marko-js/marko/pull/3570) [`e91efd4`](https://github.com/marko-js/marko/commit/e91efd40162586789383519f93d1227d3d1eb8d2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `Map`/`Set` serialization silently dropping (Set) or corrupting (Map) a member that references an ancestor object — e.g. a back-reference or undirected-graph edge. Such members are now inserted after construction so the resumed collection is intact.

- [#3571](https://github.com/marko-js/marko/pull/3571) [`ee882c8`](https://github.com/marko-js/marko/commit/ee882c82bb4deef3aee3c0c151c06c8e35035fee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize `DataView` so it can be read from content that updates in the browser. A `DataView` or typed array over a buffer that cannot be serialized (e.g. `SharedArrayBuffer`) is now reported as unserializable instead of emitting a malformed constructor call that broke the whole payload.

- [#3566](https://github.com/marko-js/marko/pull/3566) [`909d56d`](https://github.com/marko-js/marko/commit/909d56da5db7d3c9de107a893ce4d77b128d7678) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize `Intl` formatters and `Intl.Locale` so they can be read from content that updates in the browser, instead of failing to serialize. Formatters are rebuilt from `resolvedOptions()`; note that `Intl.DateTimeFormat` reports a resolved `month`/`weekday` width that can differ from the requested one in some locales (`ja`, `zh`), so a rebuilt formatter may render those fields differently than the server did.

- [#3568](https://github.com/marko-js/marko/pull/3568) [`09ee04b`](https://github.com/marko-js/marko/commit/09ee04b3e42f8a3c2c88b79d073714a2e982a3ce) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize `Temporal` values so they can be read from content that updates in the browser. Each type is rebuilt from its own string form, preserving calendar and time zone annotations along with nanosecond precision.

- [#3578](https://github.com/marko-js/marko/pull/3578) [`952dcae`](https://github.com/marko-js/marko/commit/952dcaee7b9e79bc329086c98740173d24a03061) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `template.render()`'s async iterator (`for await`) silently dropping HTML chunks — truncating the streamed document with no error — when the consumer took longer than a flush tick between reads. Buffered chunks are now retained until the consumer reads them.

- [#3566](https://github.com/marko-js/marko/pull/3566) [`f0ff1bf`](https://github.com/marko-js/marko/commit/f0ff1bf98316c3f4619a584ccc16aa62e3523058) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Say why a value is being serialized in the `Unable to serialize` development error, so it reads as a requirement on values the browser references rather than an arbitrary restriction.

## 6.3.20

### Patch Changes

- [#3553](https://github.com/marko-js/marko/pull/3553) [`71a399b`](https://github.com/marko-js/marko/commit/71a399bf47b21b372af288601b34c61003a80c20) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Thread the enclosing chunk's context into the bridged head chunk when a Marko 5 Class component renders under a Tags-API region. Previously the head chunk was built with a null context, so a Class embedded under an async/lazy Tags region lost its closest-branch association and its descendants could resume against the wrong branch (hydration mismatch).

- [#3548](https://github.com/marko-js/marko/pull/3548) [`fbbb735`](https://github.com/marko-js/marko/commit/fbbb7352634f2c17e169b87eda0fa6ef8fc34070) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Register an event handler that only reads section params (a `<for>` item, an `<await>` value, a tag body param) once when its branch is created, instead of re-attaching it every time the param value changes. The handler reads the current param from its own scope slot when invoked, so re-registration was redundant work on each keyed-list or param update.

- [#3549](https://github.com/marko-js/marko/pull/3549) [`08e5ef8`](https://github.com/marko-js/marko/commit/08e5ef8a6efc5a7963bbcce03bc163022ce00a2c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - In development, warn when the same lazy asset is imported with different `load` triggers by multiple parents. The asset streams a single trigger script, so only the first-rendered parent's trigger takes effect; the warning surfaces this instead of it silently choosing behavior by render order.

## 6.3.19

### Patch Changes

- [#3544](https://github.com/marko-js/marko/pull/3544) [`1994562`](https://github.com/marko-js/marko/commit/1994562ad85c6054514a74a17a0447e34612e2c1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compare a controlled multiple-`<select>`'s value to the DOM selection order-independently. Previously a set-equal but reordered value array spuriously fired `valueChange` (reordering the model to document order) whenever options were added or removed.

## 6.3.18

### Patch Changes

- [#3542](https://github.com/marko-js/marko/pull/3542) [`7799e44`](https://github.com/marko-js/marko/commit/7799e44a0f349a257a6fcf8e75b0830272e9fe99) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serializing an `AggregateError` whose `errors` array is shared with another reference or contains a deferred/circular member. The `AggregateError` constructor copies its first argument into a fresh `errors` slot, so those arrays previously lost their identity or silently dropped members on resume; the array is now relinked through the writable `errors` property.

- [#3543](https://github.com/marko-js/marko/pull/3543) [`1a822ef`](https://github.com/marko-js/marko/commit/1a822ef8104a13d896b4f92d70fd34adb6ffd502) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When a `Request`/`Response` is serialized after its `headers` object was already serialized standalone, reuse that reference instead of re-emitting the header entries inline and overwriting it. This dedups the emitted data and keeps other references to those headers consistent on resume.

- [#3541](https://github.com/marko-js/marko/pull/3541) [`ee8b8d0`](https://github.com/marko-js/marko/commit/ee8b8d0e5ee1d51301683ae1f0887b67ed5fcee1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape object-`style` attribute values on SSR so a value containing `;`/`{` can't inject extra declarations or rules, and so an invalid value is dropped the same way `el.style.setProperty` drops it on the client — fixing an SSR/CSR divergence and a server-only CSS-injection surface for `<div style={ prop: value }/>`.

- [#3540](https://github.com/marko-js/marko/pull/3540) [`b706533`](https://github.com/marko-js/marko/commit/b7065333ef8f32888bdb48af77b3b5e3bbd4b615) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile `<for by>` selector comparisons without an intersection. When a keyed list body compares the loop key to an owner value (e.g. `class=(selected === row.id && "danger")`), the key is stable per branch, so the comparison now depends only on the owner value and compiles to a plain for-selector closure instead of an `_or` intersection — smaller output, no per-row intersection coordination, and the comparison no longer re-runs when unrelated row data changes.

- [#3537](https://github.com/marko-js/marko/pull/3537) [`77c3071`](https://github.com/marko-js/marko/commit/77c307198230459da5714b3613d1a864fbc9e51a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Give the lazy-asset trigger loader a block body so it always returns `undefined`. Previously, when two or more `|`-separated triggers both fell back to loading (their selectors absent), the second fallback returned the truthy HTML string and the `visible`/`on-*` guards ran `observe(...)`/`addEventListener(...)` on it, throwing a `TypeError`.

## 6.3.17

### Patch Changes

- [#3527](https://github.com/marko-js/marko/pull/3527) [`be7dea6`](https://github.com/marko-js/marko/commit/be7dea6f50c365208bfaf690b6b0bbad25d94f04) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Give a cause-specific error when two-way binding (`value:=x`) to a value from array destructuring, explaining that it has no change handler and suggesting object destructuring or an explicit `Change` attribute, instead of the generic "Unable to bind to value."

- [#3523](https://github.com/marko-js/marko/pull/3523) [`d0e32de`](https://github.com/marko-js/marko/commit/d0e32de106c80d522c24a23901e2347777761d91) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Emit the bare value for a text-only tag or html-comment whose body is a lone dynamic interpolation (`<title>${x}</title>`), letting the text sink coerce it instead of generating a redundant `${_to_text(x)}` template wrapper.

- [#3531](https://github.com/marko-js/marko/pull/3531) [`74490b6`](https://github.com/marko-js/marko/commit/74490b65e4d7f675e228820f0e04aa6144561ba2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a controlled `<select>` with a void (`undefined`/`null`) value selecting a different `<option>` on the server than the client: SSR now normalizes a void value to `""` and marks a `value=""` option `selected`, matching DOM instead of letting the browser auto-pick the first option.

- [#3407](https://github.com/marko-js/marko/pull/3407) [`bba9259`](https://github.com/marko-js/marko/commit/bba92599e0709433f35237f0205a66990ea83119) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a client render where a rejected `<await>` or a failed lazy load under an ancestor `<try @placeholder>` left the placeholder shown forever. The failure path now completes the placeholder's await counter (unless it is a placeholder-less or resumed reorder counter), so the placeholder is dismissed and the caught content renders.

- [#3522](https://github.com/marko-js/marko/pull/3522) [`a236904`](https://github.com/marko-js/marko/commit/a236904c58cdea1b7d09c4d0c0f94e87ffef2c91) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Emit a single Class-API interop registration per renderer, instead of one for each tag occurrence, trimming the redundant scriptlets when the same class component is used multiple times in a template.

- [#3524](https://github.com/marko-js/marko/pull/3524) [`e6d462a`](https://github.com/marko-js/marko/commit/e6d462aae4169b1058b94e6451df9d67d777af90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop emitting a dead scope binding, walk slot, and resume marker for a `content` attribute on a native tag that also has body content — codegen already drops the attribute (body wins), so analyze now ignores it too.

- [#3517](https://github.com/marko-js/marko/pull/3517) [`5025913`](https://github.com/marko-js/marko/commit/5025913c0f6e4f21e28002bbab0ea42c085a7fa5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a hydration mismatch for a dynamic tag with positional args and a fallback body. When the tag resolves to `null` (or a string), `<${tag}(1, 2)>Fallback</>` rendered nothing on the server but the fallback body on the client; the server now renders the fallback too.

- [#3519](https://github.com/marko-js/marko/pull/3519) [`b19d9dc`](https://github.com/marko-js/marko/commit/b19d9dc9180a53d361df48a7b1565d37d5cf47ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Preserve tag-name case when escaping `</style` inside `<style>` raw text, so an author-written `</STYLE>` in a `content:`/`url(...)`/custom-property value is no longer lowercased.

- [#3525](https://github.com/marko-js/marko/pull/3525) [`3446c8e`](https://github.com/marko-js/marko/commit/3446c8e0ff9ad6ebd30ab89db00b679afef87a58) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Flatten a text-only conditional written with the `<else if=cond>` space syntax into a single placeholder ternary, matching the `<else-if=cond>` spelling — both now skip the `_if` runtime, branch scopes, and serialize guards.

- [#3526](https://github.com/marko-js/marko/pull/3526) [`2190723`](https://github.com/marko-js/marko/commit/21907239786cea54c958dd2431779d19358e1adb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop shipping a dead `_closure_get` pending-resume id in DOM output when a closure's subscriber section is not under a `<try>` `@placeholder` (only a sibling closure is) — the id had no matching HTML-side registration to look it up.

- [#3518](https://github.com/marko-js/marko/pull/3518) [`58bb403`](https://github.com/marko-js/marko/commit/58bb4035f59fb66c7eb6f4ac590d73062d04618c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep `</html>` in document order when the tag carries a resume marker (e.g. `<html lang=input.lang>` on a stateful page), instead of emitting it before the resume scripts.

- [#3521](https://github.com/marko-js/marko/pull/3521) [`36cf307`](https://github.com/marko-js/marko/commit/36cf307f05e81042fe06420fad772c1abe6f52a8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Speed up in-place keyed list updates. The `<for>` reconciler rebuilt an O(n) key→scope lookup map on every update even when nothing had moved. It now reuses the branch at each position directly and only builds the map — from the remaining unmatched scopes — once a key first lands out of order.

- [#3535](https://github.com/marko-js/marko/pull/3535) [`04e289c`](https://github.com/marko-js/marko/commit/04e289c5087b08f21a1621871ceda085ab9316b5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Restore a two-way-bound radio group (`checkedValue:=`) to its default member on a native form reset, instead of clobbering the bound value to `undefined`. On reset the fired handler now adopts the group's reset-restored default rather than the firing (unchecked) radio's value.

- [#3510](https://github.com/marko-js/marko/pull/3510) [`c56de42`](https://github.com/marko-js/marko/commit/c56de4291605cff9297f2f799ada96de8a8cec34) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Escape NUL and lone surrogates in a serialized `RegExp` source. `RegExp.source` leaves a raw NUL or lone surrogate in the pattern unescaped, and the resume payload embeds the `/.../` literal directly into a `<script>`, where a NUL is folded to U+FFFD and a lone surrogate is unencodable in UTF-8 — silently corrupting the resumed regex (an SSR/CSR mismatch). Such characters are now emitted as `\x00` / `\uXXXX` escapes; paired surrogates and normal escapes are unaffected.

- [#3529](https://github.com/marko-js/marko/pull/3529) [`f54e09a`](https://github.com/marko-js/marko/commit/f54e09a25848495b1c36d59647182e23bf843949) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink the `<for>` reconciler by dropping a redundant map. A keyed list update already builds a key→scope lookup; it now stashes each scope's old index on that same pass, so the longest-increasing-subsequence step that plans moves no longer allocates and fills a second scope→position `Map`. Same behavior, one fewer allocation per reordering update, and a slightly smaller runtime.

- [#3513](https://github.com/marko-js/marko/pull/3513) [`118c4b6`](https://github.com/marko-js/marko/commit/118c4b652a63cd876eb1fdcf620f0d73ab68720a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an SSR/CSR mismatch for a `<textarea>` with a non-string initial `value`. SSR rendered the value as text content (`_escape`), while the client set `defaultValue` via the `value=` attribute normalization, so `true`/`NaN`/`0n` rendered differently after a client render/navigation than on the server (e.g. `<textarea value=computeTotal()>` yielding `NaN`). SSR now coerces a textarea's value the same way — matching the client and `<input>` — so both agree. String values are unaffected, and the client runtime is unchanged.

- Updated dependencies [[`0187289`](https://github.com/marko-js/marko/commit/0187289c719f8ba6590a9f092c576c865a46e5da)]:
  - @marko/compiler@5.41.4

## 6.3.16

### Patch Changes

- [#3486](https://github.com/marko-js/marko/pull/3486) [`764da5b`](https://github.com/marko-js/marko/commit/764da5b2a702108375539f22970b33ccbb034533) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a clear migration error for a removed `class {}` component block. A Marko 5 `class { … }` block compiled with the tags API previously surfaced htmljs-parser's generic `Invalid attribute name.` with the caret on the class body, giving no hint that the class-component API was involved. The tags translator now recognizes `class` as a removed core tag and reports `class {} component blocks are no longer supported. Use <let> and <const> tags for state.` with the caret on `class`. Class-API (Marko 5) compilation is unaffected.

- [#3480](https://github.com/marko-js/marko/pull/3480) [`af23841`](https://github.com/marko-js/marko/commit/af23841965f63ec262e11444eaf1af2e6d3a1e12) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a controlled `<select>` / `<input type=checkbox|radio>` selecting a different option on the server than on the client when its value is `0n` or `NaN`. The SSR value normalizer (`normalizeStrAttrValue`) dropped `0n`/`NaN` to `""` while the DOM normalizer wrote `"0"`/`"NaN"`, so e.g. a controlled `<select value=0n>` with `<option value=0>` and `<option value="">` marked the empty option selected under SSR but the `0` option on the client, a hydration mismatch. The HTML normalizer now mirrors the DOM one (`isNotVoid(value) && value !== true`), so both pick the same option. (`false` already agreed, normalizing to `""` on both sides.)

- [#3495](https://github.com/marko-js/marko/pull/3495) [`447e00d`](https://github.com/marko-js/marko/commit/447e00dc37a98d75dbcb21c13ebe66c2e4aabe89) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a client-side `ReferenceError` and lost reactivity when a locally-invoked `<define>` has an unused non-final positional parameter. The compiler's argument analysis advanced its positional index only for used parameters, so an unused earlier parameter desynced every following argument, dropping its reference while the DOM output still emitted a per-parameter signal call for it, producing a bare undeclared identifier at init. Server rendering was unaffected, so the mismatch surfaced only on the client.

- [#3497](https://github.com/marko-js/marko/pull/3497) [`40b5154`](https://github.com/marko-js/marko/commit/40b5154ec0de9101c177af03a9bf539306be9e7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a locally-invoked `<define>` with a positional rest parameter (`<define/MyTag|a, ...rest|>`) silently dropping every rest argument on the client. Server rendering passed all arguments positionally, but the DOM path wired only the named parameters and never applied the rest, so `<MyTag(x, "two", "three")/>` rendered the rest on the server and lost it after hydration. A positional rest now routes through the whole-arguments path on both runtimes.

- [#3474](https://github.com/marko-js/marko/pull/3474) [`2270237`](https://github.com/marko-js/marko/commit/227023748d1081d17d213856baee1ead89c69224) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Throw clear development errors for invalid `<for>` inputs instead of failing opaquely. A `<for of>` whose value is a truthy non-iterable (a number, plain object, `Date`, …) previously surfaced the engine's `x is not iterable` with a stack pointing into compiled runtime; it now names the `of` attribute. A `<for to>`/`<for until>` with a non-finite bound previously rendered nothing (`NaN`) or looped forever (`Infinity`, hanging server rendering); it now reports the offending attribute and value. These checks are development-only, so production output is unchanged.

- [#3491](https://github.com/marko-js/marko/pull/3491) [`c7e7879`](https://github.com/marko-js/marko/commit/c7e7879aa064c850ab790c22a873b787e9b96b05) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Include `until` in the error thrown when a `<for>` tag has no range attribute. `until` is a first-class `<for>` range (`<for until=n>`), but the message only listed `of=`, `in=`, and `to=`, hiding a valid option; it now reads `requires an of=, in=, to=, or until= attribute`.

- [#3485](https://github.com/marko-js/marko/pull/3485) [`9694272`](https://github.com/marko-js/marko/commit/969427237b04e5269faefc72e4536a7498e86a33) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop the compiler hanging on a dynamic tag name that resolves through cyclic `<const>` tags. Classifying a `<${...}>` tag name walks the bound expression, following `<const>` values with no visited set, so a self-referential `<const/x=x/>` or a mutually-referential `<const/a=b/><const/b=a/>` used as a tag name looped forever during analysis. The walk now records the expressions it has visited: a self-reference surfaces the existing `Tag variable circular references are not supported.` error instead of hanging, and a mutual cycle resolves like any other dynamic tag.

- [#3488](https://github.com/marko-js/marko/pull/3488) [`6b1b898`](https://github.com/marko-js/marko/commit/6b1b8985b55da9362fc31a5137345b9467aecdd7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop the compiler crashing with `RangeError: Maximum call stack size exceeded` on a self- or mutually-referential `static`/`export` function. `getStaticDeclRefs` recursed on every value reference of a static-scope declaration with no visited set, so `static function tick() { requestAnimationFrame(tick); }` (and the `export function` and mutual `ping`/`pong` variants) re-entered the same binding forever during analysis, aborting every output with an opaque error and no source location, even though calling the function (`tick()`) compiled fine. The walk now tracks the declarations it has visited, so idiomatic self-scheduling, retry-loop, and self-registering-listener patterns compile.

- [#3496](https://github.com/marko-js/marko/pull/3496) [`8f0143d`](https://github.com/marko-js/marko/commit/8f0143d69a25581bbcc3f2737ce5eb864c932463) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a dev-mode (`MARKO_DEBUG`) crash when a camelCase SVG or MathML element (`<linearGradient>`, `<clipPath>`, `<feGaussianBlur>`, …) carries a tag variable, dynamic attribute, event handler, or a lone control-flow child. The compiler wrote the element's debug scope accessor using the source-case tag name, while the DOM walker looks the node up by its lowercased `tagName`, so the accessor never resolved and mounting or hydrating threw. The debug accessor name is now lowercased to match the walker. Optimized builds use numeric accessors and were unaffected.

- [#3489](https://github.com/marko-js/marko/pull/3489) [`b5b4cc5`](https://github.com/marko-js/marko/commit/b5b4cc5d2845bbfe848a747fb6a54af0d8c98020) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop a formatting-only newline in a `<textarea>` body from being treated as content. `<textarea>` preserves whitespace, so a natural multi-line `<textarea value=v>` with `</textarea>` on the next line — whose body is just a newline — threw `A textarea cannot have both a value attribute and body content.`, while the byte-equivalent single-line form compiled fine (and a newline-only body compiled to an initial value of `"\n"`). `preAnalyze` now strips a single leading newline from the body, matching how the HTML parser ignores one newline right after the `<textarea>` start tag. An intentional non-whitespace body still reports the value/body conflict.

- [#3483](https://github.com/marko-js/marko/pull/3483) [`099a1ff`](https://github.com/marko-js/marko/commit/099a1ff2c78317927fdd5bb51b231e3c896416ab) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn at compile time when a native element sets the same attribute more than once. `<div class="card" class="override">`, `<button onClick(){…} onClick(){…}>`, or `<img id=a id=b>` previously collapsed to the last occurrence with no diagnostic, even though Marko already errors for the analogous `<let>`/`<const>`/`<script>` duplicates. The compiler now emits a warning naming the duplicated attribute (the last value is still the one applied).

## 6.3.15

### Patch Changes

- [#3463](https://github.com/marko-js/marko/pull/3463) [`0e3a86c`](https://github.com/marko-js/marko/commit/0e3a86c392416a821a069e8439cad6b3b68ef91a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reject buffered server renders whose final `consume` aborts the boundary,
  instead of resolving with HTML from the aborted, reset boundary state.

## 6.3.14

### Patch Changes

- [#3459](https://github.com/marko-js/marko/pull/3459) [`cd63fa1`](https://github.com/marko-js/marko/commit/cd63fa15ff47c5101c3efd182b2ea51222799cee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support serializing `BigInt64Array` and `BigUint64Array` for resumption. These views previously aborted with `Unable to serialize` because instance dispatch and the internal `TypedArray` type only covered number-backed arrays. They now round-trip, emitting bigint element literals with the `n` suffix and using the compact length form for zero-filled views.

- [#3458](https://github.com/marko-js/marko/pull/3458) [`383f47d`](https://github.com/marko-js/marko/commit/383f47df0e2f07ab359a88dd75d825aa396c2287) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix duplicate header fields (notably multiple `Set-Cookie`) being lost when a `Headers`, `Request`, or `Response` is serialized for resumption. Headers were emitted as an object literal, collapsing repeated names to the last value; a repeated name now serializes as the tuple `Headers` form (`new Headers([[name, value], ...])`) so non-combinable fields round-trip.

- [#3460](https://github.com/marko-js/marko/pull/3460) [`9347a7e`](https://github.com/marko-js/marko/commit/9347a7ed73d57a2587a72a0e83ae95dba0ef6d1c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Stop silently dropping `File`/`Blob` entries when serializing a `FormData` for resumption. Previously only string entries were kept, so a resumed form reconstructed a `FormData` missing its file entries with no error. Since these values are not yet serializable, they now fail like any other unsupported value (a clear error in development, and the whole value is skipped in production) instead of shipping incomplete state.

- [#3454](https://github.com/marko-js/marko/pull/3454) [`c18a6a7`](https://github.com/marko-js/marko/commit/c18a6a7b262971faa4e0b58a9881c230cd26c485) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a `${...}` interpolation in a nested selector's prelude after a pseudo-class colon (e.g. `<style>.foo { &:hover ${x} { … } }</style>`) silently compiling to an invalid `var(--…)` in selector position. The pseudo-class colon was mistaken for a declaration-value colon, suppressing the intended error; such interpolations now correctly report that a `<style>` interpolation only resolves in a declaration value.

## 6.3.13

### Patch Changes

- [#3451](https://github.com/marko-js/marko/pull/3451) [`c4d3870`](https://github.com/marko-js/marko/commit/c4d3870f1fec40fde4b19e28165ef70761d3b7de) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix cleanup for client-created branches under resumed child scopes.

## 6.3.12

### Patch Changes

- [#3448](https://github.com/marko-js/marko/pull/3448) [`860b235`](https://github.com/marko-js/marko/commit/860b235b6dfd4e5992d45b08b22611c7d28f7c7a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the development-only `checkedValue`/`checked` mutual-exclusivity assertion missing the conflict when a spread supplies a falsy controllable value (e.g. `checkedValue={0}` or `checked={false}`). Presence is now tested with `in` instead of truthiness, matching how the runtime detects these attributes elsewhere.

- [#3445](https://github.com/marko-js/marko/pull/3445) [`b3752c9`](https://github.com/marko-js/marko/commit/b3752c95faee33ea78fe909d31a50e1df583d27d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumable `<html-comment>` whose body serializes empty (e.g. `<html-comment>${value}</html-comment>` with an empty `value`) resuming as a stray text node instead of the comment. On the client an empty comment is indistinguishable from a separator marker, so a later update rendered as visible text rather than into the comment. Such a comment is now padded with a space during SSR so its resume marker claims the comment node.

- [#3447](https://github.com/marko-js/marko/pull/3447) [`22c9e59`](https://github.com/marko-js/marko/commit/22c9e59fea432e52529d25de72e7d844aed98d38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Replace the opaque `Cannot destructure property 'local' of undefined` crash with a clear compile-time diagnostic when a `load` import has no default specifier (e.g. `import "./foo.marko" with { load: "render" }` with nothing bound).

- [#3444](https://github.com/marko-js/marko/pull/3444) [`f6312a0`](https://github.com/marko-js/marko/commit/f6312a020a2af426b366ee9909f7eebcac5445b8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update non-editable input values when their rendered value changes.

## 6.3.11

### Patch Changes

- [#3441](https://github.com/marko-js/marko/pull/3441) [`eed9e39`](https://github.com/marko-js/marko/commit/eed9e39ef82d0af6ceade1712fa38dad1e89e6e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Preserve the original server rendering error when a stream aborts while flushing an asynchronous placeholder.

- [#3438](https://github.com/marko-js/marko/pull/3438) [`a86e699`](https://github.com/marko-js/marko/commit/a86e699038307e4e3b73aaddc947a269e2efd5e0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a dynamic tag name built with `??` (such as `<const/Tag = input.tag ?? Fallback/>` used as `<${Tag}/>`) being statically collapsed to the right-hand operand in the DOM output, so the left operand was ignored and the wrong tag rendered.

- [#3439](https://github.com/marko-js/marko/pull/3439) [`2827414`](https://github.com/marko-js/marko/commit/28274146834496801a6202a30d7d18e452aa12d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix Marko 6 files in a mixed (interop) project being misclassified as Class API, and failing to compile, when their only distinguishing feature is the Tags-only `<show>` core tag. `<show>` is now recognized as a Tags API marker during feature detection.

- [#3436](https://github.com/marko-js/marko/pull/3436) [`4a27f46`](https://github.com/marko-js/marko/commit/4a27f463dc970523bff6fa03d2059108c86d93a9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix native tag attributes whose names collide with `Object.prototype` members (such as `toString`, `valueOf`, `hasOwnProperty`, or `constructor`) being silently dropped from the output or raising a spurious `is not a valid attribute` error.

- [#3443](https://github.com/marko-js/marko/pull/3443) [`88cfa70`](https://github.com/marko-js/marko/commit/88cfa70b34ab4fa8d1e5fa0c772660f173a4df1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Simplify grouping parameter-based serialization reasons during compilation.

- [#3440](https://github.com/marko-js/marko/pull/3440) [`e95cf17`](https://github.com/marko-js/marko/commit/e95cf17de4b6ff4ae1b61346033d58082ff7df2c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resumed nested branches attaching to the wrong parent when one marker closes multiple branches.

- [#3442](https://github.com/marko-js/marko/pull/3442) [`650ed36`](https://github.com/marko-js/marko/commit/650ed360adba069b01c0e97f4bfbccb546cd7991) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a top-level `return` in a `<script>` tag short-circuiting the effects of following sibling `<script>`/`<lifecycle>` tags in the same section (they compile into a single shared effect). A script whose body has a top-level `return` is now kept as an isolated call so the `return` stays local.

- [#3438](https://github.com/marko-js/marko/pull/3438) [`8ed981a`](https://github.com/marko-js/marko/commit/8ed981ab39aae311cb5c7099b4b3d9701adff91e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a lone spread that resolves to `null`, `undefined`, or `false` on a controllable element (such as `<input ...maybeNull>`) crashing the render with a `TypeError` instead of producing an attribute-less element. Both the server and client attribute helpers now guard the controllable path against a nullish spread.

## 6.3.10

### Patch Changes

- [#3434](https://github.com/marko-js/marko/pull/3434) [`b384bc0`](https://github.com/marko-js/marko/commit/b384bc03d3db5c2f02e80d9a1e9955d9e3c11655) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Compile lazy `with { load }` imports as normal eager tag imports when the `linkAssets` compiler option isn't configured (eg `@marko/vite` with `linked: false`), instead of throwing.

## 6.3.9

### Patch Changes

- [#3429](https://github.com/marko-js/marko/pull/3429) [`756200d`](https://github.com/marko-js/marko/commit/756200daef24e1d2e6ccb850cf6d8bb2441b1aaf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Slightly reduce runtime size by removing a redundant `else { break; }` branch from the DOM and HTML controllable-attribute handlers.

## 6.3.8

### Patch Changes

- [#3374](https://github.com/marko-js/marko/pull/3374) [`a9411b4`](https://github.com/marko-js/marko/commit/a9411b41d53da8853013598de4e62e050168e40f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resumed named radio group unchecking entirely when its `checkedValueChange` handler rejects the change (the controlled "ignore" pattern). On resume only the `defaultChecked` member stores a controlled value, so the revert used `undefined` as the group's old value; other members now fall back to `defaultChecked`.

- [#3428](https://github.com/marko-js/marko/pull/3428) [`9deacb1`](https://github.com/marko-js/marko/commit/9deacb173e1820ec079039d3c66e5d79f69b503d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keep sourcemaps for extracted `<style>` blocks even when the main output map is skipped. The compiler no longer emits a sourcemap for entry outputs (`hydrate`, or a `page`/`load` entry) since the generated wrapper maps back to nothing useful, and the `<style>` extractor now derives its virtual dependency's sourcemap from the configured `sourceMaps` option instead of the (now conditionally disabled) Babel output setting. Together this lets a bundler integration enable `sourceMaps` for entry compiles to preserve CSS sourcemaps without also emitting a meaningless map for the entry wrapper.

- Updated dependencies [[`9deacb1`](https://github.com/marko-js/marko/commit/9deacb173e1820ec079039d3c66e5d79f69b503d)]:
  - @marko/compiler@5.41.2

## 6.3.7

### Patch Changes

- [#3362](https://github.com/marko-js/marko/pull/3362) [`1aeec4b`](https://github.com/marko-js/marko/commit/1aeec4bf050391fcb21d270e95a9c7387d52e35a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix values yielded/returned by a serialized sync generator registering for reference dedup at positions inside the generator's lazy body. Reusing such a value in the same flush resumed it as `undefined` (the binding assignment only ran if the generator was iterated), and reuse in a later flush emitted invalid JS that killed that flush's resume script. Values are now hoisted into eagerly evaluated arguments, matching the `Symbol.iterator` serialization strategy.

- [#3357](https://github.com/marko-js/marko/pull/3357) [`4b85c0e`](https://github.com/marko-js/marko/commit/4b85c0ef3e0421d1257ac69e722f0e0200c131e7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serialized object keys made of digits beyond 2\*\*53 (e.g. 64-bit/snowflake ids) resuming as a different key. Bare numeric keys are canonicalized through `ToString(ToNumber(...))`, so digit runs that do not survive that round trip are now quoted.

## 6.3.6

### Patch Changes

- [#3423](https://github.com/marko-js/marko/pull/3423) [`7b70362`](https://github.com/marko-js/marko/commit/7b70362ec027e2f735b8782d38b388da7da3e193) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Guide coding agents to the marko cheat sheet on compile errors.

- [#3420](https://github.com/marko-js/marko/pull/3420) [`f2a63bd`](https://github.com/marko-js/marko/commit/f2a63bd7cb4358fe818a079406edfc0549ef0874) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve compiler diagnostics for common mistakes: `<for key=>` suggests `by=`, a bare line of root-level text suggests the text syntax, and camelCase `style=` object keys warn to use kebab-case.

- Updated dependencies [[`7b70362`](https://github.com/marko-js/marko/commit/7b70362ec027e2f735b8782d38b388da7da3e193)]:
  - @marko/compiler@5.41.1

## 6.3.5

### Patch Changes

- [#3418](https://github.com/marko-js/marko/pull/3418) [`688f52b`](https://github.com/marko-js/marko/commit/688f52bfef1dbf4029f3862d6a8cf6b2c2a9274e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Import tags from installed packages by the name their taglib was resolved through, instead of by a realpath which for a virtual store (eg pnpm) is not importable.

- Updated dependencies [[`688f52b`](https://github.com/marko-js/marko/commit/688f52bfef1dbf4029f3862d6a8cf6b2c2a9274e)]:
  - @marko/compiler@5.41.0

## 6.3.4

### Patch Changes

- [#3399](https://github.com/marko-js/marko/pull/3399) [`0b2c95e`](https://github.com/marko-js/marko/commit/0b2c95e324d26e2fbee3e9cc3002d4107c3ee34e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Bridge a Class parent's declarative `on-x(...)` event bindings on a Tags API child so they fire, including across SSR resume and split (`component-browser`) parents.

- [#3408](https://github.com/marko-js/marko/pull/3408) [`c889a27`](https://github.com/marko-js/marko/commit/c889a270110989c69a0db9dfd3f3b8f9c6fd576e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make a server render's `toReadable()` lazy (it renders on first read, not on creation) and flush `pipe()` after each chunk so it streams through buffering transforms like `compression`.

- [#3412](https://github.com/marko-js/marko/pull/3412) [`30dddc6`](https://github.com/marko-js/marko/commit/30dddc61012001543e0f2205bc0fdef93642c326) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the text-only `<if>` optimization importing the output-specific `_to_text` helper during the cached pre-analyze phase, which could leak the server (HTML) runtime — including the serializer — into the client bundle. Runtime helper imports are now restricted to the translate phase.

- [#3411](https://github.com/marko-js/marko/pull/3411) [`f9c24de`](https://github.com/marko-js/marko/commit/f9c24defbea7d25303da86a40937023dddb02df5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Faster server-side serialization: fast-path scope references and plain-object/array dispatch, and scan object keys by char code. Output is unchanged.

- [#3409](https://github.com/marko-js/marko/pull/3409) [`e917c2d`](https://github.com/marko-js/marko/commit/e917c2d53eabdc75c47982ec516bd8b8f2a079be) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Custom tag variables whose child scope is never serialized now emit a plain, tree-shakeable signal instead of an impure `_var_resume` registration, shrinking client bundles.

## 6.3.3

### Patch Changes

- [#3391](https://github.com/marko-js/marko/pull/3391) [`9bb8b3d`](https://github.com/marko-js/marko/commit/9bb8b3d9f2bac2f7abec419d6077d233cf375791) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Keying a `<for>` by its own loop parameter (`<for|city| of=cities by=city>`) is now a guided compile error suggesting the property-string and function forms (`by="id"` / `by=(city) => key`), instead of dying at render time with a bare undefined-variable error — the `by=` expression is evaluated before the loop runs, so the loop parameter is not in scope there.

- [#3393](https://github.com/marko-js/marko/pull/3393) [`ef4f23f`](https://github.com/marko-js/marko/commit/ef4f23f55faa0d2b48a978f247a693677cc5ed90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose `cheatsheet.md` through the package `exports` map so module resolvers can locate it as `marko/cheatsheet.md`.

- [#3388](https://github.com/marko-js/marko/pull/3388) [`642c68d`](https://github.com/marko-js/marko/commit/642c68d4736d24533de0021901a6c556413c621c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make common syntax errors self-guiding. Call-style control flow (`<if(cond)>`, `<await(x) p>`, `<show(x)>`) now says how to write the condition/value as an attribute; bare JS declarations at the template root (`let count = 0;`) and slashless `<let count=0>`/`<const x=1>` point at the tag-variable form and `static`; unknown tags from other frameworks get curated pointers (`<slot>` → `<${input.content}/>`, `<state>` → `<let>`) before falling back to nearest-name suggestions; JSX-style brace-wrapped attribute values (`onClick={handler}` and values that only parse once unwrapped) explain that attribute values are plain JavaScript expressions; attribute tags on `<await>` point at `<try>` with `<@placeholder>`/`<@catch>`. Also fixes a typo in the nested-attribute-tags assertion message ("Tag not support" → "Tag does not support").

- [#3332](https://github.com/marko-js/marko/pull/3332) [`5fc3bce`](https://github.com/marko-js/marko/commit/5fc3bced984f70a592f398e47a62a4e82d1df4e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reads recorded after their owning expression was merged into another
  node's extra (eg a `$global` read tracked at identifier-visit time after
  an `<if>`'s analyze merged its test into the tag's extra) now land on the
  merge target instead of splitting the expression's references.

- [#3390](https://github.com/marko-js/marko/pull/3390) [`ec97955`](https://github.com/marko-js/marko/commit/ec97955940333049a7ceb014cae9cc7d1339c749) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report every analyze-stage error in a template at once instead of stopping at the first. Analyze failures are now recorded through the compiler's diagnostics channel (`diagnosticError`), and the compiler mirrors the parse layer by throwing all error diagnostics together at the end of the analyze stage (duplicates deduped, capped at 8) — or, when compiling with `errorRecovery`, keeping them as recoverable diagnostics for editors instead of throwing. The tags translator reports tag-level analysis failures this way, skipping the failed tag's subtree to avoid cascading follow-on errors. Templates with a single error produce byte-identical output.

- [#3332](https://github.com/marko-js/marko/pull/3332) [`5fc3bce`](https://github.com/marko-js/marko/commit/5fc3bced984f70a592f398e47a62a4e82d1df4e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - `$signal` abort-ids are now allocated once during analyze and stamped on
  each expression root's extra, so every output/entry translate of a cached
  file reads the same id — agreement across compiles is structural instead
  of a property of identical visit order. Previously the ids were allocated
  at translate time from a module-level map keyed by section; sections are
  cached-analysis objects that outlive compiles — the compiler `cache`
  shares one analyzed file across every output/entry kind and each compile
  translates a clone — so the old map leaked allocations across compiles of
  the same cached file and drifted the ids (`$signal(scope, 0)` → `1`) on
  the second dom-mode translate of the same cached file.

- [#3392](https://github.com/marko-js/marko/pull/3392) [`d734bd0`](https://github.com/marko-js/marko/commit/d734bd0c5d5c34e0f7c91b04cf43cc6dc24afa9f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ship an LLM-optimized syntax reference (`cheatsheet.md`) inside the published `marko` package, giving tooling a stable in-package path (`node_modules/marko/cheatsheet.md`) to point coding agents at when they write or fix Marko code.

- Updated dependencies [[`642c68d`](https://github.com/marko-js/marko/commit/642c68d4736d24533de0021901a6c556413c621c), [`ec97955`](https://github.com/marko-js/marko/commit/ec97955940333049a7ceb014cae9cc7d1339c749)]:
  - @marko/compiler@5.40.2

## 6.3.2

### Patch Changes

- [#3364](https://github.com/marko-js/marko/pull/3364) [`3327f22`](https://github.com/marko-js/marko/commit/3327f22dbbe50e5965392a9ca4368bc1700c5b2a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<script>` content escaping only handling `</script`. A body containing `<!--` followed by `<script` put the HTML tokenizer in the script-data double-escaped state, where the real `</script>` no longer closes the element and the rest of the page is swallowed into it. `<script` and `<!--` now receive the same `\x3C` escape, and the escaped remainder preserves its original case.

- [#3371](https://github.com/marko-js/marko/pull/3371) [`b41967c`](https://github.com/marko-js/marko/commit/b41967c636689e064d5f0e4324797d1392f07b87) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix static `-->` inside `<html-comment>` being written unescaped: SSR markup closed the comment early (leaking the rest as visible text) and the client template parsed into extra nodes, crashing hydration walks. Static comment text now gets `_escape_comment`'s transform at compile time in both output targets.

- [#3375](https://github.com/marko-js/marko/pull/3375) [`d7e5ad1`](https://github.com/marko-js/marko/commit/d7e5ad117e022bb4c076cc60937babaddc9713eb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a compile error when an `<option>` nested within a `<select>` that has a `value` attribute is missing its own `value` attribute or uses `selected`. The select's `value` only matches options by their `value` attributes, so these silently rendered with no selection applied.

- [#3363](https://github.com/marko-js/marko/pull/3363) [`f520a70`](https://github.com/marko-js/marko/commit/f520a70d22986c0991a8a9266d175d9aafc9079d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix an SSR crash (`TypeError: Cannot read properties of null (reading 'id')`) when a long string first serialized as a promise/stream/async-generator settled value was reused in a later flush. Such strings now claim their dedup binding eagerly, matching how object values on that path already behave.

- [#3361](https://github.com/marko-js/marko/pull/3361) [`a8cfae7`](https://github.com/marko-js/marko/commit/a8cfae7143dac43bb4b60c2fab622cf37af1699b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a partially-consumed sync generator resuming as an async generator, which broke client-side `for..of`/spread over the resumed value (no `Symbol.iterator`).

## 6.3.1

### Patch Changes

- [#3381](https://github.com/marko-js/marko/pull/3381) [`bb2441a`](https://github.com/marko-js/marko/commit/bb2441a55381e5776fb0856acbb9416c5b0decc3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix attribute escaping only handling fully-formed, semicolon-terminated character references. HTML parsers also decode semicolon-less numeric references (`&#38x` parses as `&x`) and, in attribute values, legacy named references when the next character is not `=` or alphanumeric (`x &amp y` parses as `x & y`), so several authored values round-tripped to different strings. `&` is now escaped whenever it starts anything that could parse as a reference (`&#` or `&` + ASCII letter); a bare `&` still passes through raw.

- [#3379](https://github.com/marko-js/marko/pull/3379) [`f901f42`](https://github.com/marko-js/marko/commit/f901f4200a5ba4904311b071d7bb5df230d9bb8a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<define>` with a destructured tag variable plus body content crashing on the client with `ReferenceError: $define_content is not defined` (also reproducible with an identifier variable whose content is never read). The content section's renderer declaration is elided when nothing reads the content, but the `content:` property still referenced it; both are now elided under the same condition.

- [#3376](https://github.com/marko-js/marko/pull/3376) [`7c0c0b5`](https://github.com/marko-js/marko/commit/7c0c0b5c457a759d8fede43e76aa5e4d744e0d84) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resume claiming the wrong node for stateful text that serializes empty directly after an element or comment sibling (`<div><span>s</span>${text}</div>` with empty text bound updates to a `.data` expando on the span, and a preceding `<html-comment>`'s content was overwritten). Such placeholders now emit the same protective `<!>` separator used between sibling text.

- [#3382](https://github.com/marko-js/marko/pull/3382) [`a986ea6`](https://github.com/marko-js/marko/commit/a986ea6c96787c4645e6c013c26dc8ff7c534e40) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix hydration never completing when an `<await>` inside streamed content is dropped by a `<try>` catch. Reorder markers whose content can no longer render now flush as empty reorders so client counters settle.

- [#3358](https://github.com/marko-js/marko/pull/3358) [`73572f1`](https://github.com/marko-js/marko/commit/73572f11dc8b6dbc7a3aa35f7fd4c7c2e091cfb4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serialized strings corrupting in transit: unpaired surrogates and NUL were emitted raw, so UTF-8 encoding (or the HTML tokenizer inside the inline script) replaced them with U+FFFD before the client could resume them. Both now escape, and a fast-path regex guard skips the escape loop entirely for strings that need no escaping (the common case, measurably faster than before).

## 6.3.0

### Minor Changes

- [#2957](https://github.com/marko-js/marko/pull/2957) [`466a2fe`](https://github.com/marko-js/marko/commit/466a2fe29fbf20ff9a512d455224c6bb661a4842) Thanks [@kanashimia](https://github.com/kanashimia)! - Support returning an object from the `<lifecycle>` tag's `onMount` handler. The returned properties are assigned onto the lifecycle instance, making values created at mount (element references, third party instances, etc.) available as `this` properties in `onUpdate` and `onDestroy`.

### Patch Changes

- [#3373](https://github.com/marko-js/marko/pull/3373) [`2919dc3`](https://github.com/marko-js/marko/commit/2919dc3942c4b87123b1116c4da9e501d43614be) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the debug attribute-value assertion whitelisting any `on*`/`*Change`-named attribute, which let function values render as literal attribute source with no warning (e.g. a spread `{checked, valueChange}` on a plain input wrote `valueChange="(v) => ..."` into the DOM). Handlers the runtime actually consumes never reach the attribute writers, so any function value there now errors in debug, with a hint for unapplied change handlers.

- [#3348](https://github.com/marko-js/marko/pull/3348) [`a65f4bc`](https://github.com/marko-js/marko/commit/a65f4bcd666f32b592283948f52d3c5ca9f66025) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink SSR output slightly by reserving dense accessor ids for closure and change-handler keys instead of prefixing the binding's accessor with a letter.

- [#3368](https://github.com/marko-js/marko/pull/3368) [`f9061e6`](https://github.com/marko-js/marko/commit/f9061e67b87809ae1f91fc59d44a89de4391553e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a duplicate `value` attribute on `<let>` (e.g. `<let/x=input.a value=input.b/>`) wiring reactivity to one attribute while generating code for the other, which threw a `ReferenceError` on the client. It is now a compile error, matching `<script>`.

- [#3367](https://github.com/marko-js/marko/pull/3367) [`9d4645b`](https://github.com/marko-js/marko/commit/9d4645b2e70eea7be210c21f56fa01d4b9fa0b4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix assignments to a positional tag parameter (e.g. `<for|item|>` + `item = x` in a handler) generating code that referenced an undeclared binding, throwing `ReferenceError: $Change is not defined` during SSR. This is now a compile error pointing at the assignment, since a positional parameter has no object to carry a change handler.

- [#3370](https://github.com/marko-js/marko/pull/3370) [`5d85bfa`](https://github.com/marko-js/marko/commit/5d85bfab0626f47de7f346e87383e9996062e98c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix assignments to `<id>` and `<define>` tag variables compiling to silent no-ops (the assignment was replaced with its bare right-hand side). They now report the same "readonly and cannot be mutated" compile error as `<const>`.

- [#3366](https://github.com/marko-js/marko/pull/3366) [`c7fc346`](https://github.com/marko-js/marko/commit/c7fc34662204784b76f6bb99647a88b7f41d063a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix RegExp attribute values rendering differently on the client than on the server. SSR special-cased `RegExp` to write its `.source` while the DOM runtime stringified the whole expression, so the first post-hydration update corrupted an SSR-rendered attribute. The special case is removed: both targets now stringify RegExp values the same way (`pattern="/^a+$/"`).

- [#3355](https://github.com/marko-js/marko/pull/3355) [`856f2ea`](https://github.com/marko-js/marko/commit/856f2ea1faeaf7310063a7eef50ddbe147c8e452) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serialized `Error`/`AggregateError` values emitting invalid JS when the `cause`/`errors` value cannot be written inline (e.g. a circular reference back through the error), which aborted the entire resume script.

- [#3356](https://github.com/marko-js/marko/pull/3356) [`14329cd`](https://github.com/marko-js/marko/commit/14329cd144479d575ee6f6dc28ed22700881257f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serialization dispatching on `val.constructor`, which let an own `constructor` property (e.g. in parsed JSON data) silently corrupt or drop the value. Values are now classified by their prototype's constructor.

- [#3369](https://github.com/marko-js/marko/pull/3369) [`924357d`](https://github.com/marko-js/marko/commit/924357df27b1e69efede9f32928693b1c8434184) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<textarea value=x>body</textarea>` silently dropping the author's `value` attribute (the body was appended as a second, last-wins `value`). Combining both is now a compile error.

## 6.2.5

### Patch Changes

- [#3347](https://github.com/marko-js/marko/pull/3347) [`9849a13`](https://github.com/marko-js/marko/commit/9849a1338a2c88245d3fa9537ff55737b30059ab) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve render queue speed and memory by storing pending render slots at the signal key; intersection pending counters move to complemented keys so the two cannot collide.

## 6.2.4

### Patch Changes

- [#3337](https://github.com/marko-js/marko/pull/3337) [`9a6d2bc`](https://github.com/marko-js/marko/commit/9a6d2bc82e5c4ef4e7f9eeeea8a5073746302edf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Report a code-frame compile error for unsupported keys in destructuring patterns. Previously a computed key with an identifier expression (`{ [key]: value }`) was silently treated as a literal property name, producing mismatched server/client values, and other computed keys threw a raw error with no template location.

- [#3345](https://github.com/marko-js/marko/pull/3345) [`c19f592`](https://github.com/marko-js/marko/commit/c19f5925585e37163661eec4619d9e891c526e65) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix multiple `<style>` tags of the same flavor in one template clobbering each other's CSS. Each block's virtual file now resolves to a distinct path; single-style templates are unchanged.

## 6.2.3

### Patch Changes

- [#3329](https://github.com/marko-js/marko/pull/3329) [`98ea020`](https://github.com/marko-js/marko/commit/98ea020a54a6a61b919d43a7846b54745f0a5e9d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a batch of runtime and translator bugs:
  - Fix an array-pattern rest element in a tag param or nested destructure (e.g. `<for|[first, ...rest] of rows|>`) being aliased to a sibling binding, which produced wrong values for the rest and its siblings.
  - Fix `${...}` interpolation that includes a template literal (e.g. a `<textarea>` body) losing escape sequences by using the cooked instead of raw quasi value.
  - Fix a run of adjacent static-text placeholders with no intervening text node (e.g. `<div>${"a"}${"b"}${dynamic}</div>`) dropping a DOM walk step, and two static texts separated only by a static placeholder or comment (e.g. `a${"x"}b`) over-counting it — either of which misaligned a following dynamic node.
  - Fix a typed-array view that starts at offset 0 but doesn't span its whole buffer serializing a truncated buffer, breaking a later view that shares the buffer.
  - Fix a registered/resumable object or class method with a computed key losing its `computed` (and `static`) flag during SSR translation, changing the property name.
  - Reject a string `by` key on `<for in>`/`<for to>`/`<for until>` at compile time with a helpful error instead of crashing at render (string `by` is only supported on `<for of>`).

## 6.2.2

### Patch Changes

- [#3327](https://github.com/marko-js/marko/pull/3327) [`d298ff1`](https://github.com/marko-js/marko/commit/d298ff1df7e4c138c7ee33254a8d5d004e0896f5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only treat a non-page template as an `embed` (with a randomized, non-idempotent render id) when the `linkAssets` compiler option is configured. Without it — as in most test and SSR-only setups — every template keeps a deterministic render id, so server integration tests that render templates directly stay idempotent.

## 6.2.1

### Patch Changes

- [#3323](https://github.com/marko-js/marko/pull/3323) [`33f21ae`](https://github.com/marko-js/marko/commit/33f21aec205b6fe00790d04d7ec9e30c953b6701) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip importing and calling a child template's setup export when compile time analysis proves it is a noop. This compounds: a component whose setup only called such children now exports a noop setup itself, letting its own parents skip the call too.

- [#3320](https://github.com/marko-js/marko/pull/3320) [`281f3b8`](https://github.com/marko-js/marko/commit/281f3b8ef6c3ba68d24155cd9812a2c21e265a7a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Mark `_hoist` calls in compiled DOM output as `@__PURE__` so unused hoisted tag variable getters can be removed by bundlers.

- [#3322](https://github.com/marko-js/marko/pull/3322) [`35ec01b`](https://github.com/marko-js/marko/commit/35ec01baa54a31b2a4144c969cbd58d2902b36fd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a resume crash (`Cannot read properties of undefined (reading 'nodeType')` in `setConditionalRenderer`) when a `<script>` effect flushed before an in-order `<await>` resolved triggered a state update targeting content rendered after the pending `<await>`. Effects are now held on the blocked chunk and flush once its async content completes, so state updates only run against markers that exist in the document.

- [#3317](https://github.com/marko-js/marko/pull/3317) [`f07a3dc`](https://github.com/marko-js/marko/commit/f07a3dce5a35ed3312bde01f40fa622a1c4c0f02) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reads inside functions whose value can never be observed - native event handlers (including via spread attributes) and inputs a child template only ever invokes - no longer subscribe the expression, which previously re-created and re-attached/re-passed the function on every change. The function reads current values from the scope when invoked.

- [#3320](https://github.com/marko-js/marko/pull/3320) [`a031ac5`](https://github.com/marko-js/marko/commit/a031ac5ac8e715709a6252c44753fde287d3501c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing `<let>` change handlers when the tag variable is never assigned.

- [#3323](https://github.com/marko-js/marko/pull/3323) [`62c17be`](https://github.com/marko-js/marko/commit/62c17be31c3961a634216e51231875942f367ac0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix analysis of related controllable attributes merging an expression's references into itself, which duplicated its tracked reads.

- [#3320](https://github.com/marko-js/marko/pull/3320) [`303d3de`](https://github.com/marko-js/marko/commit/303d3de6ad3e7a3a1ce998831b06ae9c5ea6f96d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing the owner scope reference for state driven `<if>` and `<for>` branches; the resume runtime now links branch owners from the markers it already processes.

- [#3320](https://github.com/marko-js/marko/pull/3320) [`4b12581`](https://github.com/marko-js/marko/commit/4b125816ef0c7d47efe2e922f7453c640d1eaa58) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Encode static serialize reason groups as a numeric bitmask instead of an object literal, avoiding an allocation per custom tag instance during SSR.

- [#3324](https://github.com/marko-js/marko/pull/3324) [`eea2ffb`](https://github.com/marko-js/marko/commit/eea2ffbdcf8ae1a35d5e1b808680b7333d286b3e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a placeholder at the edge of a `<show>` body merging with the text adjacent to the `<show>` tag. Because `<show>` inlines its body into the parent, a template like `<strong>+ <show=cond>${value}</show></strong>` serialized the static `+ ` prefix and the placeholder value as a single text node with no `<!>` separator, so the first client-side update overwrote the whole node and deleted the static text. Sibling-text analysis now looks through `<show>` body boundaries in both directions.

- [#3325](https://github.com/marko-js/marko/pull/3325) [`2329b2c`](https://github.com/marko-js/marko/commit/2329b2c653c28b27be1a4f9c2212414eb1cc341f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink and speed up the dynamic `<style>` runtime: `;` and `{` in interpolated values are now hex escaped in a single pass (so a raw `;` always ends a declaration and a raw `{` is always the rule opener, letting the client-side updater splice with `indexOf` instead of an escape-aware scan), the shell selector drops its whitespace, the shell helper applies the `nonce` itself instead of a separate generated statement, and unchanged rule text no longer rewrites the style element.

## 6.2.0

### Minor Changes

- [#3309](https://github.com/marko-js/marko/pull/3309) [`62c5b8f`](https://github.com/marko-js/marko/commit/62c5b8ff67ae22d0948e8b8fc5e646dbb0875599) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support `${...}` interpolation in `<style>` tags.

- [#3315](https://github.com/marko-js/marko/pull/3315) [`9d79006`](https://github.com/marko-js/marko/commit/9d790064143d8784d9f16997693181638656dd1e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add a `<show>` core tag. Unlike `<if>`, the body is always rendered and kept mounted; the value only toggles whether the body's nodes are in the document, so state in the body (component state, input values, and the DOM nodes themselves) persists across toggles.

  ```marko
  <show=condition>
    Hello!
  </show>
  ```

  The body compiles inline into the parent section rather than as a branch, so a resumed page never ships the body's template to the browser; when the value can change client side only a small node-range toggle is bundled. Hidden content is parked in a detached document fragment. On the server, hidden content still renders (so it resumes) inside a `<t hidden>` wrapper, which is dissolved lazily the first time the value changes. With a static value the tag compiles to plain markup with no runtime at all.

  Note that until the first client-side toggle, server-rendered hidden content remains in the document (hidden); afterward it is detached while hidden. Moving nodes out of the document resets transient state like focus, unlike a pure `display: none` toggle.

## 6.1.24

### Patch Changes

- [#3310](https://github.com/marko-js/marko/pull/3310) [`0f6ac28`](https://github.com/marko-js/marko/commit/0f6ac2825e28ad4e7257068ef39eb3e494a409c2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Collapse single-source `_or` intersections onto their source signal and inline members read only by the intersection, shrinking the generated DOM bundle.

- [#3314](https://github.com/marko-js/marko/pull/3314) [`efbc2e9`](https://github.com/marko-js/marko/commit/efbc2e974db2a5a642b4c8355f5b1f27530c9911) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize the common "selected row" pattern: when a value from the loop's parent scope — a `<let>`, a `<const>`, or an `input` member — is compared for equality against a `<for>` loop's unique key (e.g. `class=(selected === row.id && "danger")`, `input.selected === row.id`, or `<if=selected === row.id>`), a change to that value now updates only the two affected rows (the one losing the key and the one gaining it) instead of re-running the binding for every row — turning an O(n) update into O(1). Detected automatically at compile time for `of`/`by`, `of` index, `in` name, and `to`/`until` range keys, including multiple such values per loop; no template changes required.

## 6.1.23

### Patch Changes

- [#3306](https://github.com/marko-js/marko/pull/3306) [`bcbd992`](https://github.com/marko-js/marko/commit/bcbd9926359dbbe735370fc023f7791136f78857) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Collapse pass-through signals for `<for>` and tag-body params that are only read by member access, shrinking the generated DOM bundle.

## 6.1.22

### Patch Changes

- [#3281](https://github.com/marko-js/marko/pull/3281) [`802234e`](https://github.com/marko-js/marko/commit/802234ec6f2f222b29a6016eb733e5640f82659f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render native attribute values at compile time. Conditional and logical attribute values are pushed down to their branches so the literal side is serialized at build time, and a shared `name=` prefix is hoisted out so only the differing value stays dynamic — e.g. `title=x ? "a" : "b"` compiles to `title=${x ? "a" : "b"}`, and `aria-hidden=x && "true"` serializes the `"true"` side without re-evaluating `x`. Because `class`/`style` omit a falsy value, `class=x && "active"` further simplifies to `x ? " class=active" : ""`. A `class` object/array with a static base is resolved up front without re-evaluating any toggle: a single toggle picks a precomputed literal, a few index a hoisted table packed from the toggles, and more concatenate the string for `_attr_class` — in every case the class array/object is no longer allocated and the quoting is resolved at build time.

## 6.1.21

### Patch Changes

- [#3303](https://github.com/marko-js/marko/pull/3303) [`ccd2b37`](https://github.com/marko-js/marko/commit/ccd2b3794f300eeb8cfa09a778fc09ba147510a5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix two resume bugs in control-flow branches: a client-created `<if>`/`<for>`/dynamic-tag branch could be orphaned from the branch tree (leaking effect/`onDestroy` cleanup) when its owner was driven only by input, and a bare `<await>` (no enclosing `<try>`) could throw a `HierarchyRequestError` when its promise re-resolved after resume.

  The closest branch for a control-flow owner is now derived during resume from the branch markers it already emits — nested under its enclosing stateful branch the same way branches link to their parents — so no extra closest-branch id is serialized.

## 6.1.20

### Patch Changes

- [#3298](https://github.com/marko-js/marko/pull/3298) [`c199491`](https://github.com/marko-js/marko/commit/c199491311dc23511c493d7f7ddce34789d63d36) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run a lazily-loaded branch's setup effects only after it is connected. When a lazy tag loads with pending input values its insertion is deferred until those values resolve, but its setup -- and the effects it queues, such as `<script>` content and event-attach effects -- previously ran before the branch's nodes were inserted. Setup now runs in that same deferred render, so its effects run only once the branch is connected, whether or not a `<try>` ancestor is present.

- [#3300](https://github.com/marko-js/marko/pull/3300) [`4f8f805`](https://github.com/marko-js/marko/commit/4f8f8057c3eab4174d103856b51590aa2c37a43d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a batch of runtime and translator bugs:
  - Sibling dynamic attribute tags first discovered within a single control-flow branch now share a group, so the DOM output no longer assigns to an undeclared variable (ReferenceError) and correctly delivers each tag's reactive value.
  - Multi-segment `<style.module.css>` shorthand extensions now compile instead of being rejected as unsupported html attributes.
  - Optimized builds no longer emit the dev-only `_assert_init` wrapper for derived own-variable reads (the guard read a stale config value instead of the active `optimize` option).
  - Known attribute lookups no longer resolve `Object.prototype` members for attribute names like `constructor` or `toString`.
  - `$signal` deduplication is keyed correctly for the first expression in a section, avoiding a duplicate abort controller and reset.
  - A serialized `RegExp` whose source contains `<` is now escaped so it cannot break out of the inline resume `<script>`.
  - An `Error` serialized with an explicitly falsy `cause` (`0`, `""`, `false`, `null`) now preserves the cause on resume instead of dropping it.
  - An uncontrolled `<select>` no longer force-selects an empty/falsy-value `<option>`.
  - A controlled-checked `<input>` (e.g. a radio button) no longer drops its static `value` attribute; the controlled-attribute skip is now scoped per branch consistently in both the server and client runtimes.
  - Rendering a Marko 5 class component as tags with `null` input no longer throws.

## 6.1.19

### Patch Changes

- [#3296](https://github.com/marko-js/marko/pull/3296) [`df49ad7`](https://github.com/marko-js/marko/commit/df49ad7831546086be1e2828a55f3830aa0dd837) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Resolve controlled radio-group siblings and the focused element against the `document` directly instead of the element's root node, removing the remaining `getRootNode()` lookups from the runtime.

- [#3292](https://github.com/marko-js/marko/pull/3292) [`f368176`](https://github.com/marko-js/marko/commit/f36817678d43fe2c77f8357f70c4575649a1b078) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Skip serializing the controlled `type` for statically-typed controllable form fields, since it is only read back on resume by the spread attribute path. Shrinks the resume payload with no behavior change.

- [#3295](https://github.com/marko-js/marko/pull/3295) [`7458238`](https://github.com/marko-js/marko/commit/7458238e1a52c500ed5c6b2914e52495c0ec2e1a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Always delegate native events from the `document` rather than each element's root node. This removes the `getRootNode()` lookup from the delegation path and shrinks the runtime.

- [#3291](https://github.com/marko-js/marko/pull/3291) [`fb7b08a`](https://github.com/marko-js/marko/commit/fb7b08ad9195edae1de363162a6dd50c6b2f71b7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a Class API child rendered by a Tags API parent not hydrating after SSR when the child hydrates itself (`classHydration: "self"`) but the Tags side passes it no serialize reason (e.g. an interactive or split component like `ebay-button` used without any reactive/event input). Previously only `Descendant` boundaries were serialized in this case, so the child's server-rendered DOM never came alive in the browser.

## 6.1.18

### Patch Changes

- [#3289](https://github.com/marko-js/marko/pull/3289) [`45fb443`](https://github.com/marko-js/marko/commit/45fb44378e0838be35db9a701be44b2d1ac9efc9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve dead code and serialization reductions when using the tags/class compat layer

- [`167712c`](https://github.com/marko-js/marko/commit/167712c069f3efae7efc94651aee8e80110278e9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a crash when re-rendering an inert (server only) Class API child rendered by a Tags API parent.

## 6.1.17

### Patch Changes

- [#3282](https://github.com/marko-js/marko/pull/3282) [`0144550`](https://github.com/marko-js/marko/commit/0144550a3c9d301a496110a96defbb47361c04eb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add the `Scopable` alias to `MarkoTagBody`. It was already treated as scopable by the runtime checks (`isScopable`/`isScope`, so it gets its own scope) but was missing from the `Scopable` alias group, so Babel's scope-crawl reset visitor — which is registered via that alias — never reset a tag body's bindings during an ancestor/program-level `scope.crawl()`; it appended freshly-collected references on top of stale ones. Combined with an AST mutation that moves a reference out of a removed subtree (e.g. flattening a text-only `<if>`), a tag-body parameter (`<await>` value, `<for>` item) could retain a reference into the removed nodes, making the analyzer emit invalid output such as `const  = _content_resume(...)` that crashed the bundler.

- Updated dependencies [[`0144550`](https://github.com/marko-js/marko/commit/0144550a3c9d301a496110a96defbb47361c04eb)]:
  - @marko/compiler@5.39.66

## 6.1.16

### Patch Changes

- [#3271](https://github.com/marko-js/marko/pull/3271) [`bf09dab`](https://github.com/marko-js/marko/commit/bf09dab75d4acc08940e99c758d64bbbe8988079) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a non-promise `<await>` value synchronously even when the `<await>` is inside a `<try>`. Previously the browser runtime could only render it synchronously at the top level and deferred to the next tick inside a `<try>` (because the await value is resolved before its content branch is created); it now renders in the same pass.

- [#3269](https://github.com/marko-js/marko/pull/3269) [`fdb5627`](https://github.com/marko-js/marko/commit/fdb56274e6ba9986d5398427dbdc9c17bf3c3844) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render a `<await>` tag synchronously when its value is not a promise, instead of crashing with `value.then is not a function`. This matches the server runtime, which already renders non-promise values synchronously.

- [#3273](https://github.com/marko-js/marko/pull/3273) [`47bbd04`](https://github.com/marko-js/marko/commit/47bbd04f707b1dd0eb0d68e766b7d5b7a1ff0aba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Collapse value signals that only forward their scope and value to another signal (`(scope, value) => fn(scope, value)`) down to the target signal itself, removing the redundant wrapper closure from the generated output.

- [#3265](https://github.com/marko-js/marko/pull/3265) [`3a66e8b`](https://github.com/marko-js/marko/commit/3a66e8b8a08db82f9a7d51ec6a01335684f4032f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Render known tag content passthroughs (`<${input.x}/>` with no tag variable, arguments, attributes or body) through a leaner `_dynamic_tag_content` signal instead of the general `_dynamic_tag`. When a known custom tag or `<define>` tag forwards statically known body content, the parent now calls this specialized signal, which skips renderer normalization, the native (string) tag branch, tag variables and parameter handling. Where that content branch is included in the client build (e.g. mounted inside a client-toggled `<if>`), this drops the heavy `_dynamic_tag` dependencies and roughly halves the bundled cost of that code. Server-rendered content is tree-shaken from the client as before, so those bundles and resume behavior are unchanged.

- [#3278](https://github.com/marko-js/marko/pull/3278) [`8b34976`](https://github.com/marko-js/marko/commit/8b3497645b7fc684a4aec0a08b4305eb19a7f34b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize text rendering: collapse text-only `<if>`/`<else>` chains in native elements to a single placeholder, escape only the dynamic parts of a placeholder (static strings are escaped at compile time), and hoist static leading/trailing text out of placeholders into static text nodes.

- [#3274](https://github.com/marko-js/marko/pull/3274) [`d043f9c`](https://github.com/marko-js/marko/commit/d043f9c778bd7964b23471e1d8668511b23936d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix static (server only) pages not linking their client side assets. Colocated style files (eg `template.style.css`), `<style>` blocks, and imports matching the `hydrateIncludeImports` option are now included in a page's client entry even when nothing in its template tree is interactive, so completely static routes are no longer rendered unstyled.

## 6.1.15

### Patch Changes

- [#3266](https://github.com/marko-js/marko/pull/3266) [`69e199d`](https://github.com/marko-js/marko/commit/69e199d4608f9cc6ee3c7a201858c8ff7ff7bc09) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error in development when a dynamic tag (`<${value}>`) receives a non-renderable value — a primitive, or an object without a valid `content` renderer. `MARKO_DEBUG`-only and stripped from production.

## 6.1.14

### Patch Changes

- [#3262](https://github.com/marko-js/marko/pull/3262) [`c467f09`](https://github.com/marko-js/marko/commit/c467f09fb8098ad8ca94423fa9490993a4f87612) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error in development when a `<for>` tag's `by` attribute returns an invalid key — a non-string/number value (e.g. an object, which collapses every item to `[object Object]`) or a duplicate value. These previously only logged a `console.error` warning while silently corrupting keyed reconciliation (state, focus, and animations attaching to the wrong items). The checks are `MARKO_DEBUG`-only and stripped from production.

- [#3253](https://github.com/marko-js/marko/pull/3253) [`ce92da6`](https://github.com/marko-js/marko/commit/ce92da60f04ce5b0e9bf5fa6a61eb4b07cbb3154) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<for to>`/`<for until>` range loops corrupting their DOM on the first update after an SSR resume. Without an explicit `by`, these loops are keyed by their iteration value, but the HTML writer decided whether to serialize the loop key by comparing the key against the iteration value rather than the positional index — so the key was never written. On resume the branches were keyed by position while the client re-keyed them by value, and any range loop where the value differs from the position (`from` other than `0`, or a `step` other than `1`) with resumable content (event handlers, `<let>`, etc.) would tear down and rebuild its branches. The writer now compares against the positional index, matching `<for of>`.

- [#3251](https://github.com/marko-js/marko/pull/3251) [`8fb0bd7`](https://github.com/marko-js/marko/commit/8fb0bd7e01f4819141837377ebd7e3bb8faae1c4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error on native tags when an attribute name is a recognizable idiom from another framework (React, Svelte, Vue) that is not valid in Marko, with a suggestion for the correct syntax. These previously compiled but silently produced a junk attribute (HTML attribute names are case-insensitive, so e.g. `className` becomes the `classname` attribute, not `class`). Examples:

  - React: `className` → `class`, `htmlFor` → `for`, `defaultValue` → `value`, `defaultChecked` → `checked`, `acceptCharset` → `accept-charset`, `httpEquiv` → `http-equiv`
  - Svelte: `class:active` → `class={ active: condition }`, `style:color` → `style={ color: value }`, `on:click` → `onClick`, `bind:value` → `value:=state`
  - Vue: `v-if` → `<if>`, `v-for` → `<for>`, `v-model` → `value:=state`, `v-on:click` → `onClick`, `v-bind:class` → `class`

  The check runs for both static attributes (compile error) and dynamic/spread attributes (`MARKO_DEBUG`-only runtime error in the server and client attribute runtimes). Only native tags are checked — custom components may still accept input props with these names. (Vue's `:`/`@` and Angular's `[`/`(`/`*` shorthands already error as invalid attribute names.)

- [#3264](https://github.com/marko-js/marko/pull/3264) [`d3055ef`](https://github.com/marko-js/marko/commit/d3055efc6072d5cf92749cb58b8a2bf7efa8a555) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `<lifecycle>` `onDestroy` not running after resume when it is the only interactive feature of a component nested in control flow. The lifecycle cleanup is registered through `$signal` at runtime, which requires the scope to resume with its closest branch linked; the section is now marked so that link is serialized.

- [#3260](https://github.com/marko-js/marko/pull/3260) [`262f277`](https://github.com/marko-js/marko/commit/262f277212fe5a17eb4df09060e35cbff3c07d63) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error in development when a native tag attribute or text interpolation receives a value that can't meaningfully render (a plain object, a promise, a symbol, or a function). For example `<div title={ ... }>` or `${somePromise}` previously rendered useless output like `[object Object]`. Object and function attribute literals are also caught at compile time. `class`/`style`, `content`, event handlers, and change handlers, as well as arrays and values with a meaningful `toString`, are unaffected.

- [#3261](https://github.com/marko-js/marko/pull/3261) [`e9f04e3`](https://github.com/marko-js/marko/commit/e9f04e3e76152d7088315e1312551184f6535749) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Warn in development when a controlled `<select>`'s `value` matches no `<option>`. A single select always forces one option selected, so an unmatched value cannot round-trip through SSR resume (the server serializes which option is selected, not the value) and the controlled value is lost on the client. Both the server and client runtimes now emit a `MARKO_DEBUG` `console.error` so the mistake is surfaced during development.

- [#3259](https://github.com/marko-js/marko/pull/3259) [`cbf7a49`](https://github.com/marko-js/marko/commit/cbf7a49fe5f63e0c27b40ca697bd53b59f06d5c7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix the SSR serializer emitting an own `__proto__` data property as a prototype setter. A plain object with an own `__proto__` key (e.g. produced by `JSON.parse`) was serialized as `{__proto__: value}`, which on deserialization sets the object's prototype instead of creating an own property — dropping the data and mutating the prototype. Such keys are now emitted as a computed key (`{["__proto__"]: value}`) so they round-trip as normal own properties.

- [#3252](https://github.com/marko-js/marko/pull/3252) [`e8c75db`](https://github.com/marko-js/marko/commit/e8c75dbe69492bfb5e403f69febcf13fd25cbc9e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a controlled form binding (`value`/`checked`/`checkedValue`/`open` together with its `*Change` handler) applied through a spread (`<input ...attrs>`) continuing to take effect after the spread drops it. The controlled handler and type were only written by the controllable setters and never cleared, so the persistent input listener kept firing the stale change handler and mutating state on an element that was no longer controlled. The binding is now reset each render and re-established only when the controlling attribute is still present.

- [#3254](https://github.com/marko-js/marko/pull/3254) [`e8b06b5`](https://github.com/marko-js/marko/commit/e8b06b516c6d520e8a047503ef0e94f722077d07) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix text-only native tags (`<title>`, `<style>`, `<html-comment>`, etc.) corrupting dynamic text in the client build. When such a tag's body contained a placeholder, the compiler built the template literal's `raw` string escaping only backticks — not backslashes or `${`. Babel emits code from `raw`, so a backslash in the static text became a JS escape sequence at runtime (e.g. `\b` → backspace) and a literal `${` became a stray interpolation; the server (HTML) build used the correct escaper, so SSR and the hydrated client diverged. The compiler now reuses the shared `escapeTemplateRaw` helper for these literals.

## 6.1.13

### Patch Changes

- [#3249](https://github.com/marko-js/marko/pull/3249) [`6e9e085`](https://github.com/marko-js/marko/commit/6e9e085aae227790b52cb7e454686e4c4995f5df) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix a conditional (`<if>`) rebuilding its first branch — discarding live DOM state — on the first re-evaluation after an SSR resume. The HTML serializer elides a conditional's renderer index when it is `0`, but the DOM runtime left that accessor uninitialized on resume, so the guard saw `0 !== undefined` and needlessly tore down and rebuilt the resumed branch. The runtime now treats a resumed scope's absent index as `0` (a freshly created scope still renders its first branch).

- [#3242](https://github.com/marko-js/marko/pull/3242) [`5c4af81`](https://github.com/marko-js/marko/commit/5c4af8114a8ee64fd44569eaea3afd1317980461) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `&&`, ternary (`a ? b : c`), and `&&=` expression results being treated as non-nullable unless _both_ sides were nullable. Since `a && b` yields `a` when `a` is falsy and a ternary yields whichever branch is taken, the result is nullable if _either_ side is. Under-approximating dropped the optional-chaining / `|| {}` guards on reads of such bindings, throwing at runtime; the result is now correctly treated as nullable when either side is, matching the `||`/`??` cases.

- [#3250](https://github.com/marko-js/marko/pull/3250) [`226bc67`](https://github.com/marko-js/marko/commit/226bc6792cefc4c74f4b7c0b862293dceb244633) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error when a non-function value is passed to a native tag event handler (`onClick`, `on-click`, …) or change handler (`valueChange`, `checkedChange`, `openChange`, …). Previously a value like `<button onClick=5>` or `<input value=x valueChange="handler">` silently compiled and the handler was wired up with a non-function (or dropped), doing nothing at runtime. Handler values must now be a function or a falsey value — falsey values (`null`, `undefined`, `false`, `0`, …) are still allowed and mean "no handler", matching the runtime, so patterns like `onClick=items.length && (() => …)` continue to work. Statically known invalid values are reported as a compile error; a `MARKO_DEBUG`-only runtime check catches dynamically passed invalid values.

  The lowercase `on*` attribute check (e.g. `<button onclick=…>`) is aligned to the same falsey rule: its value must be a string or a falsey value (including `0`, `""`, etc.), not just `null`/`undefined`/`false`.

- [#3248](https://github.com/marko-js/marko/pull/3248) [`b16d0c8`](https://github.com/marko-js/marko/commit/b16d0c81608024e4277139ec7caaaed7ccf47851) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error when a non string/void value is passed to a lowercase `on*` attribute on a native tag (e.g. `<button onclick=() => {}>`). Marko event handlers use the `onClick`/`on-click` form, so a lowercase `onclick` is treated as a plain native attribute and the value would have been silently stringified instead of attaching a listener. Lowercase `on*` attribute values must now be a string, `null`, `undefined`, or `false`. Statically known invalid values are reported as a compile error, and a `MARKO_DEBUG`-only runtime check catches dynamically passed invalid values; both suggest the correct camelCase handler name.

- [#3238](https://github.com/marko-js/marko/pull/3238) [`743b327`](https://github.com/marko-js/marko/commit/743b327bad368dd843ea84d0dcadff42da7c402d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix `async` method-shorthand event handlers (e.g. `async onClick() { … }`) being normalized with their `async` and `generator` flags swapped. The handler was rewritten as a non-async generator, so any `await` inside it failed to compile (`` `await` is only allowed within async functions ``). The flags are now preserved.

- [#3247](https://github.com/marko-js/marko/pull/3247) [`69d39e1`](https://github.com/marko-js/marko/commit/69d39e1fc11627dd94664882820ca8583fffc734) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix event handlers applied through a spread (`<div ...attrs>`) not being removed when they are dropped from the spread on a later render. Delegated handlers are stored on the element, and only the handlers present in the current render were (re)applied — there was no pass to clear one that had disappeared (plain attributes are cleared via the `el.attributes` scan; events had no equivalent). A removed handler therefore stayed attached and kept firing. Handlers absent from the spread are now reset.

- [#3246](https://github.com/marko-js/marko/pull/3246) [`7c285a3`](https://github.com/marko-js/marko/commit/7c285a3957a75fb2571829b11d8a63b3e4b43c5a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add a `MARKO_DEBUG`-only `console.error` when a `<for>` tag's `by` attribute returns a value that is not a string or number. Such keys can't reliably track item identity or survive SSR serialization/resume, so this surfaces the misuse during development in both the server (HTML) and client (DOM) runtimes.

## 6.1.12

### Patch Changes

- [#3233](https://github.com/marko-js/marko/pull/3233) [`9b2c837`](https://github.com/marko-js/marko/commit/9b2c8373c33f293c573ac9d7e7a02baaebb396be) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect client rendering of `<await>` content that contains nested child scopes (such as a nested component). The eager, detached render of the await body removed only a single scope from the pending-scopes list, which cleared the `Creating` flag on the await branch (or one of its children). When the promise resolved, the affected scope's setup ran in update mode instead of create mode. For example an `<input value=resolvedValue>` inside the await body rendered empty. All eagerly-created scopes are now deferred together and committed when the await resolves.

## 6.1.11

### Patch Changes

- [#3229](https://github.com/marko-js/marko/pull/3229) [`e22546b`](https://github.com/marko-js/marko/commit/e22546b86f26a997afa06cecc630e13d256176a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce serialization when providing spread content to a native tag.

- [#3228](https://github.com/marko-js/marko/pull/3228) [`8ff8a5d`](https://github.com/marko-js/marko/commit/8ff8a5dc786e4c39dc9908871a7f73810bb501f4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize void and empty-string attribute values consistently across SSR and CSR. A generic dynamic attribute with an empty string now renders as a present (bare) attribute matching the server output, instead of being removed on the client. For controllable form values (`checkedValue`, `<select>`/`<option>` value), `null`/`undefined`/`false`/`""` are all treated as the same empty value, so a void binding matches an empty `value` or `<option value="">` placeholder — the same on the server and the client.

## 6.1.10

### Patch Changes

- [#3225](https://github.com/marko-js/marko/pull/3225) [`5b1c199`](https://github.com/marko-js/marko/commit/5b1c199049f857628d7e9ad3c2fd1a038fd98334) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue serialized array buffers which are duplicated in the stream.

- [#3225](https://github.com/marko-js/marko/pull/3225) [`43ec366`](https://github.com/marko-js/marko/commit/43ec3666ac44a2bb529359486d0ad0a9dfcd189d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with unserializable whatwg request body.

- [#3226](https://github.com/marko-js/marko/pull/3226) [`ff4df2d`](https://github.com/marko-js/marko/commit/ff4df2d9d6595af46c54b184d282c64b9285bbef) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve client side render queue performance.

- [#3225](https://github.com/marko-js/marko/pull/3225) [`ca8bb7a`](https://github.com/marko-js/marko/commit/ca8bb7ab640e0ac19ce6594dc35746e67ab9a349) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serializing formdata key value order.

## 6.1.9

### Patch Changes

- [#3223](https://github.com/marko-js/marko/pull/3223) [`e6553d7`](https://github.com/marko-js/marko/commit/e6553d744e2f63b045a0c2afc0dd67617b0fef4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Release marko@5 as `m5` dist-tag and marko@6 as `latest` dist-tag.

## 6.1.8

### Patch Changes

- [#3222](https://github.com/marko-js/marko/pull/3222) [`c6166b0`](https://github.com/marko-js/marko/commit/c6166b01111fab993ff00bef922f888c0756d422) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where if a lazy loaded chunk loaded before the entry chunk it could cause a runtime error around missing serializable functions. Defers lazy load chunk initialization until after the main entry chunk.

- [#3219](https://github.com/marko-js/marko/pull/3219) [`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with bound dynamic/computed member expression getting incorrect change handler property.

- [#3219](https://github.com/marko-js/marko/pull/3219) [`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with spread tag arguments to a known tag in csr.

- [#3221](https://github.com/marko-js/marko/pull/3221) [`9941ac5`](https://github.com/marko-js/marko/commit/9941ac5d16b1647a3ffb951169903f9bd6827b59) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serialization of a known child's scope when it receives a reactive value through a `...rest` destructure that is forwarded to descendants. The parent now propagates a serialize reason for the rest binding, so the child (and its descendants) resume correctly instead of crashing on the first hydrated update.

- [#3219](https://github.com/marko-js/marko/pull/3219) [`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure consistent attribute ordering across server and client renders.

- [#3219](https://github.com/marko-js/marko/pull/3219) [`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with native tag change handlers not always causing the server render to output a visit marker.

- [#3221](https://github.com/marko-js/marko/pull/3221) [`91fbe09`](https://github.com/marko-js/marko/commit/91fbe09a9a60e7ec81817a81dd8fc8efc60a3e47) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix bound attribute refinement modifier on a destructured value forwarding the modified value through the change handler instead of reassigning the destructured `const` binding.

- Updated dependencies [[`ddaf642`](https://github.com/marko-js/marko/commit/ddaf642defeaffc8bdc6d8710cc809737667f914)]:
  - @marko/compiler@5.39.65

## 6.1.7

### Patch Changes

- [#3217](https://github.com/marko-js/marko/pull/3217) [`44c5e86`](https://github.com/marko-js/marko/commit/44c5e868940930f0e560bac73a44f6833026d509) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with injected asset lazy load scripts not being evaluated.

## 6.1.6

### Patch Changes

- [#3215](https://github.com/marko-js/marko/pull/3215) [`2b69f2d`](https://github.com/marko-js/marko/commit/2b69f2d63b2f173e013666d0c54099c708083650) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where a global with deduped or shared references existed across flushed chunks.

## 6.1.5

### Patch Changes

- [#3211](https://github.com/marko-js/marko/pull/3211) [`2999ffc`](https://github.com/marko-js/marko/commit/2999ffcb59082b7405fe2641586b5c7bd19781e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix import analysis crashing on `ImportDeclaration` nodes that have no `attributes` array, such as imports inserted by babel plugins or taglib transformers using the `@babel/types` builders (which omit the array).

## 6.1.4

### Patch Changes

- [#3210](https://github.com/marko-js/marko/pull/3210) [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add native lazy loading of tags.

  Tags can be lazily loaded by adding a `load` import attribute, in both the tags API and the class API:

  ```marko
  import Child from "./child.marko" with { load: "visible .selector" }

  <Child/>
  ```

  The attribute value is either `render`, which loads the module when the tag first renders in the browser, or one or more `|` separated triggers that start the load:

  - `visible <selector>` loads when an element matching the selector intersects the viewport (supports `?rootMargin=`).
  - `idle` loads when the browser becomes idle (supports `?timeout=`).
  - `media <query>` loads when the media query matches.
  - `on<Event> <selector>` loads when the event fires on an element matching the selector.

  Lazily loaded content still server renders, tree shakes, and resumes. The server tracks the assets each lazy section needs, writing inline trigger scripts into the HTML as it streams to avoid network waterfalls. Lazy loading requires a bundler integration through the `linkAssets` compiler option.

- [#3210](https://github.com/marko-js/marko/pull/3210) [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add compiler entry compilation and native asset handling for bundler integrations.

  - `entry: "page" | "load"` compiles a template as a top level page entry or a lazily loaded entry, replacing the deprecated `output: "hydrate"`.
  - `linkAssets: { runtime, onAsset }` connects the bundler: `onAsset(kind, file, id)` is called for every discovered page and load entry, and `runtime` names a module whose `flush` function resolves an asset id into the HTML for its tags while rendering.

  With `linkAssets` configured the server tracks the assets needed by each page, writing their script tags into the streamed HTML (at the end of `<head>` when rendered, otherwise before the first flush).

- [#3208](https://github.com/marko-js/marko/pull/3208) [`9e043c0`](https://github.com/marko-js/marko/commit/9e043c07242a90d8d489098261da51964597c59c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rework scope serialization and resumption: scopes serialize through a per-render context with canonical ids (smaller payloads; scopes that serialize no props are elided entirely), registered factories are invoked through that context, async serialized values (promises/streams) settle through the mutation queue so completions are no longer dropped or misordered across flushes, and embedded renders resume through the same machinery.

- [#3210](https://github.com/marko-js/marko/pull/3210) [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add version APIs for tooling: `@marko/compiler` now exports its `version`, translators export theirs, and `getRuntimeVersion(translator)` returns the resolved translator's version.

- Updated dependencies [[`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666), [`5005d96`](https://github.com/marko-js/marko/commit/5005d96ed13d9f898dcca2a185210a533aae7666)]:
  - @marko/compiler@5.39.64

## 6.1.3

### Patch Changes

- [#3207](https://github.com/marko-js/marko/pull/3207) [`6e26d78`](https://github.com/marko-js/marko/commit/6e26d78c4ff1010f73379c05730379a8c547e0b8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix derived value intersections updating in a non-deterministic order, which could render a stale downstream derived value after an update.

- [#3207](https://github.com/marko-js/marko/pull/3207) [`5764948`](https://github.com/marko-js/marko/commit/576494819e95700e2977ade541cb86dd235c5711) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Shrink the inlined walker runtime bootstrap slightly.

- [#3205](https://github.com/marko-js/marko/pull/3205) [`ec8aa26`](https://github.com/marko-js/marko/commit/ec8aa265b73adb1315c8ef020cd080f34d756033) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix reference tracking for array rest elements in tag params and destructuring patterns (reads through the rest were tracked against shifted indices).

  Fix assigning `undefined` to `<let>` and derived values not applying when the value had never been set, and only handle `valueChange` for `<let>` tags that statically use it.

- [#3207](https://github.com/marko-js/marko/pull/3207) [`06dd990`](https://github.com/marko-js/marko/commit/06dd99093557a451e8a8a142025f9ccca2434a07) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce serialized output size: serialize dates in epoch form, dedupe strings starting at 13 characters, skip the backing array binding for Map/Set values that can never be referenced again, and serialize self-yielding iterables (attr tags) with `yield this` instead of a deferred circular assignment.

- [#3207](https://github.com/marko-js/marko/pull/3207) [`ef30af9`](https://github.com/marko-js/marko/commit/ef30af9ab391f4cd439234f3547c01736ede5287) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Accumulate referenced hoists per section instead of overwriting them per expression, and remove unused reference tracking metadata.

- [#3207](https://github.com/marko-js/marko/pull/3207) [`4aeb437`](https://github.com/marko-js/marko/commit/4aeb4373b2f77bafe6ded48afccfc2b048953513) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Only check for destroyed branches when flushing renders in apps that use branches, request the next frame before flushing scheduled renders, and simplify an internal renderer type cast.

## 6.1.2

### Patch Changes

- [`3d4d156`](https://github.com/marko-js/marko/commit/3d4d1564ee514940e8b998a73c4b5d160f8bd16f) Thanks [@vwong](https://github.com/vwong)! - fix: register content renderer when downstream component has own state

- [`156517d`](https://github.com/marko-js/marko/commit/156517ddea688a56356ec58cb69c954103fd397e) Thanks [@vwong](https://github.com/vwong)! - Fix setting `class` on SVG elements throwing `TypeError: setting getter-only property "className"`

## 6.1.1

### Patch Changes

- [#3195](https://github.com/marko-js/marko/pull/3195) [`94abdc7`](https://github.com/marko-js/marko/commit/94abdc73cdcd824508d3a25f9e27f4959fe1bdcc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve serialized function inlining (reduces html serialized state size).

- [#3196](https://github.com/marko-js/marko/pull/3196) [`e6a46be`](https://github.com/marko-js/marko/commit/e6a46bee8c954e056433131cc697e86607724f20) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Misc minor dom bundle size improvements.

- [#3183](https://github.com/marko-js/marko/pull/3183) [`03f9f23`](https://github.com/marko-js/marko/commit/03f9f23aff3ceeaf98c2f4c92158016ab15f3dd3) Thanks [@vwong](https://github.com/vwong)! - Optimise serialisation of static children

## 6.1.0

### Minor Changes

- [#3184](https://github.com/marko-js/marko/pull/3184) [`6bbeb1f`](https://github.com/marko-js/marko/commit/6bbeb1f2a40772f49394d8d694b207b4f0f3fb28) Thanks [@vwong](https://github.com/vwong)! - Optimise serialisation of Marko.Body

### Patch Changes

- [#3192](https://github.com/marko-js/marko/pull/3192) [`c05121e`](https://github.com/marko-js/marko/commit/c05121e98cf5f94cb023ea524a212e0c6c415f8c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid namespace imports which leads to better inlining in rolldown.

## 6.0.173

### Patch Changes

- [#3190](https://github.com/marko-js/marko/pull/3190) [`d050807`](https://github.com/marko-js/marko/commit/d0508070b355511647995634c33da240aa87f032) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid patching async/generators multiple times when multiple ssr marko runtimes are loaded in the same process.

## 6.0.172

### Patch Changes

- [#3188](https://github.com/marko-js/marko/pull/3188) [`78a15b7`](https://github.com/marko-js/marko/commit/78a15b74637dcb7cafc131a36f47fbdc0e91889d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Attr tag local member expression hoists

## 6.0.171

### Patch Changes

- [#3179](https://github.com/marko-js/marko/pull/3179) [`42de2f9`](https://github.com/marko-js/marko/commit/42de2f9633f07ff050cab50b69eafa2870bf7e32) Thanks [@vwong](https://github.com/vwong)! - Allow "${" string in attributes

## 6.0.170

### Patch Changes

- [#3180](https://github.com/marko-js/marko/pull/3180) [`5462011`](https://github.com/marko-js/marko/commit/54620115748d0aa24a131f3569aeef7f3796534f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid importing any client runtime code when no templates have need initialization.

## 6.0.169

### Patch Changes

- [#3176](https://github.com/marko-js/marko/pull/3176) [`3a6b10c`](https://github.com/marko-js/marko/commit/3a6b10c13c77372cce2da50b1da81b7fe5a28ad6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Unify some class/tags api html types.

## 6.0.168

### Patch Changes

- [#3171](https://github.com/marko-js/marko/pull/3171) [`13e9561`](https://github.com/marko-js/marko/commit/13e956117267bd0cc4b2bd9670367c55ba306b52) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect declaration hoisting in production runtime builds.

## 6.0.167

### Patch Changes

- [#3168](https://github.com/marko-js/marko/pull/3168) [`5238b9f`](https://github.com/marko-js/marko/commit/5238b9fbad084f6f4e4628ed6ee7fc2774a5140f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with update branch not being serialized correctly with mutable tag var from a dynamic tag.

## 6.0.166

### Patch Changes

- [#3165](https://github.com/marko-js/marko/pull/3165) [`e4c0874`](https://github.com/marko-js/marko/commit/e4c08749fbe90572099f85757b157effab80c055) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize runtime for bundling with rolldown.

- [#3165](https://github.com/marko-js/marko/pull/3165) [`0be6dad`](https://github.com/marko-js/marko/commit/0be6dad0d770efa17e568ee3f96f0d8e87a490cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use replaced enum pattern instead of mangled properties to produce more compressible runtime.

## 6.0.165

### Patch Changes

- [#3158](https://github.com/marko-js/marko/pull/3158) [`6bf1616`](https://github.com/marko-js/marko/commit/6bf16167ecac61aebf70b05acc39fc4cd78c4d3d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Ensure that `<try>` respects empty `<@catch/>`

## 6.0.164

### Patch Changes

- [#3159](https://github.com/marko-js/marko/pull/3159) [`19d4b37`](https://github.com/marko-js/marko/commit/19d4b37d0806c4185eed4e0f300092621974f45e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix escaping issue for dynamic text interpolation inside `<script>`, `<style>`, `<html-script>` and `<html-style>` tags.

  The issue was that the escaping logic for those tags used a CASE SENSITIVE search for the closing tag which could be bypassed like so:

  ```marko
  <script>${"</SCRIPT><img src=x onerror=alert('uh oh')>"}</script>
  ```

  Note that `script` and `style` there should _never_ render unsanitized user defined values, regardless of wether or not the closing tag is escaped, since these are conceptually just "eval".

- [#3159](https://github.com/marko-js/marko/pull/3159) [`19d4b37`](https://github.com/marko-js/marko/commit/19d4b37d0806c4185eed4e0f300092621974f45e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix escaping for `<html-comment>` tag.
  Previously this tag relied on normal xml escaping which looks for `<`.
  This PR updates to have a special escape for `<html-comment>` tags that replaces `>` instead.

  ```marko
  // Previously incorrectly escaped.
  <html-comment>${">Uh oh"}</html-comment>
  ```

## 6.0.163

### Patch Changes

- [#3148](https://github.com/marko-js/marko/pull/3148) [`9874646`](https://github.com/marko-js/marko/commit/987464666ad45107a66a2da96c8e2224ff3d8eb6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing dynamic closure signal indexes for the first dynamic closure.

## 6.0.162

### Patch Changes

- [#3145](https://github.com/marko-js/marko/pull/3145) [`654fdc2`](https://github.com/marko-js/marko/commit/654fdc2ea9423d61ede4b87d5fdc4e9ae79bec4a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve support for class/tags interop when using legacy renderer apis.

## 6.0.161

### Patch Changes

- [#3141](https://github.com/marko-js/marko/pull/3141) [`7e7acd6`](https://github.com/marko-js/marko/commit/7e7acd6f15d8910764db50c961367cb518a79360) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize assignments to tag variables that could get pruned.

- [#3141](https://github.com/marko-js/marko/pull/3141) [`69a673c`](https://github.com/marko-js/marko/commit/69a673ca428cd52da3a2b77034e7ab4696ef1625) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Dedupe section serialize guards when the same reason is referenced multiple times.

- [#3144](https://github.com/marko-js/marko/pull/3144) [`bb97657`](https://github.com/marko-js/marko/commit/bb9765754f7a6d450f7998e424c7658bceaea85e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where controlled text input could fail to resolve new cursor position.

- [#3143](https://github.com/marko-js/marko/pull/3143) [`6c86710`](https://github.com/marko-js/marko/commit/6c867107231664c1858dd2f77fcf20bd005b9ec8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using zwj for empty rendered placeholder string content.

## 6.0.160

### Patch Changes

- [#3137](https://github.com/marko-js/marko/pull/3137) [`d965e38`](https://github.com/marko-js/marko/commit/d965e382168e9945e71e2e3e6b87f32c90c8d59a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add types for <meta> tag

- [#3138](https://github.com/marko-js/marko/pull/3138) [`c9d7389`](https://github.com/marko-js/marko/commit/c9d7389aaacc166059cd59e5e7299ee277c49918) Thanks [@vwong](https://github.com/vwong)! - Add missing `command` and `commandfor` for HTMLButtonElement

## 6.0.159

### Patch Changes

- [#3135](https://github.com/marko-js/marko/pull/3135) [`ae034a5`](https://github.com/marko-js/marko/commit/ae034a5e45843cadb4dded01d8322cff14b5887e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues with incorrect intersection offset encoding in production builds.

- [#3135](https://github.com/marko-js/marko/pull/3135) [`ae034a5`](https://github.com/marko-js/marko/commit/ae034a5e45843cadb4dded01d8322cff14b5887e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with return tag type analysis when using known define tags.

## 6.0.158

### Patch Changes

- [#3133](https://github.com/marko-js/marko/pull/3133) [`1ca1a71`](https://github.com/marko-js/marko/commit/1ca1a71d0f07c2e9e233899c4677005026873942) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add validations around tags api attribute names.

- Updated dependencies [[`1ca1a71`](https://github.com/marko-js/marko/commit/1ca1a71d0f07c2e9e233899c4677005026873942)]:
  - @marko/compiler@5.39.62

## 6.0.157

### Patch Changes

- [#3125](https://github.com/marko-js/marko/pull/3125) [`1ee9ec8`](https://github.com/marko-js/marko/commit/1ee9ec8163a5e5e97ce6f64134c43450495bd14d) Thanks [@rturnq](https://github.com/rturnq)! - Add runtime guard in debug when reading tag variable in own body

- [#3130](https://github.com/marko-js/marko/pull/3130) [`2dc2152`](https://github.com/marko-js/marko/commit/2dc21520fbd1029c55c7e6c8c4f1a641d5cb8b90) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support bound attribute modifiers as a way to cast change handler values.

- Updated dependencies [[`2dc2152`](https://github.com/marko-js/marko/commit/2dc21520fbd1029c55c7e6c8c4f1a641d5cb8b90)]:
  - @marko/compiler@5.39.61

## 6.0.156

### Patch Changes

- [#3121](https://github.com/marko-js/marko/pull/3121) [`22b2ecc`](https://github.com/marko-js/marko/commit/22b2ecce8e76e781485304d936d8aaf051f18fa0) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Add `webkitdirectory` boolean attribute to the `HTML.Input` type definitions

- [#3124](https://github.com/marko-js/marko/pull/3124) [`bc2e7f2`](https://github.com/marko-js/marko/commit/bc2e7f2bfb2c165b108f70153169601996663532) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve support for embedded copies of Marko (tags api). Now automatically generates a render ID, and cleans up upon removal.

## 6.0.155

### Patch Changes

- [#3119](https://github.com/marko-js/marko/pull/3119) [`1b0d6d4`](https://github.com/marko-js/marko/commit/1b0d6d457ab68ee1756a942305f6eea309020bca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose top level cjs translator facade from @marko/runtime-tags to support older versions of jest.

- [#3119](https://github.com/marko-js/marko/pull/3119) [`109e423`](https://github.com/marko-js/marko/commit/109e4237b2ba12cc1db11f345614e62ab5d675e0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where babel internal api was not correctly using package overrides when publishing.

- Updated dependencies [[`109e423`](https://github.com/marko-js/marko/commit/109e4237b2ba12cc1db11f345614e62ab5d675e0)]:
  - @marko/compiler@5.39.60

## 6.0.154

### Patch Changes

- [#3117](https://github.com/marko-js/marko/pull/3117) [`e0419aa`](https://github.com/marko-js/marko/commit/e0419aaea01c9125fc5b67cfb51ed5fabb674dbb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrades eslint which captured some unecessary variable initializations and assignments.

- [#3114](https://github.com/marko-js/marko/pull/3114) [`cdd9c14`](https://github.com/marko-js/marko/commit/cdd9c1404e3795d67844e9ccccfe070ff8bde646) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add "did you mean?" when the tag is not found

- [#3118](https://github.com/marko-js/marko/pull/3118) [`1961089`](https://github.com/marko-js/marko/commit/1961089c02743978cc4887346ff293a160d5139a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid loading babel configs when babel is not installed locally.

- Updated dependencies [[`e0419aa`](https://github.com/marko-js/marko/commit/e0419aaea01c9125fc5b67cfb51ed5fabb674dbb), [`1961089`](https://github.com/marko-js/marko/commit/1961089c02743978cc4887346ff293a160d5139a)]:
  - @marko/compiler@5.39.59

## 6.0.153

### Patch Changes

- [#3112](https://github.com/marko-js/marko/pull/3112) [`319294c`](https://github.com/marko-js/marko/commit/319294cbaafccbae6dfa1d9b018ae5210b876123) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor loop reconciler to be more efficient and smaller bundled size.

## 6.0.152

### Patch Changes

- [#3110](https://github.com/marko-js/marko/pull/3110) [`900a3d5`](https://github.com/marko-js/marko/commit/900a3d54a97606fb8be1a4b7d90d03313d5d7643) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure types stripped before transform phase in compiler.

- Updated dependencies [[`900a3d5`](https://github.com/marko-js/marko/commit/900a3d54a97606fb8be1a4b7d90d03313d5d7643)]:
  - @marko/compiler@5.39.58

## 6.0.151

### Patch Changes

- [#3108](https://github.com/marko-js/marko/pull/3108) [`97cf126`](https://github.com/marko-js/marko/commit/97cf126772fa4521f171d3d968b18a11c6e0028f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with translating concise mode tags api style tag.

- [#3108](https://github.com/marko-js/marko/pull/3108) [`f1a93a7`](https://github.com/marko-js/marko/commit/f1a93a7f4a0230aa57cf62aea094db370e0a0fad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade htmljs-parser to fix a concise mode whitespace normalization issue.

- Updated dependencies [[`97cf126`](https://github.com/marko-js/marko/commit/97cf126772fa4521f171d3d968b18a11c6e0028f), [`f1a93a7`](https://github.com/marko-js/marko/commit/f1a93a7f4a0230aa57cf62aea094db370e0a0fad)]:
  - @marko/compiler@5.39.57

## 6.0.150

### Patch Changes

- [#3105](https://github.com/marko-js/marko/pull/3105) [`39ffc6a`](https://github.com/marko-js/marko/commit/39ffc6abe837ec7ec948d8cf041d7e10e8a7f589) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Dedupe long strings when serialized.

## 6.0.149

### Patch Changes

- [#3103](https://github.com/marko-js/marko/pull/3103) [`aa7f4d6`](https://github.com/marko-js/marko/commit/aa7f4d6385d1587db0f64c9102353d05958407cd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with local closures within attribute tags being rendered by a native tags content attribute.

## 6.0.148

### Patch Changes

- [#3100](https://github.com/marko-js/marko/pull/3100) [`c1abbbd`](https://github.com/marko-js/marko/commit/c1abbbd76d7f65c947c748ea6f2cd40467db3660) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with pending await closures.

## 6.0.147

### Patch Changes

- [#3098](https://github.com/marko-js/marko/pull/3098) [`49ff6ac`](https://github.com/marko-js/marko/commit/49ff6ac664825f04a20ebfd1fb73c39eab4b44af) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure uncontrolled native elements never update their underlying state.

- [#3098](https://github.com/marko-js/marko/pull/3098) [`a212235`](https://github.com/marko-js/marko/commit/a2122357400211eea952586b6a2b6701ee84f7bc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure default values are set for form elements when controlled handler present.

- [#3098](https://github.com/marko-js/marko/pull/3098) [`a212235`](https://github.com/marko-js/marko/commit/a2122357400211eea952586b6a2b6701ee84f7bc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure updating an uncontrolled form element does not impact it's live value when controllable.

- [#3098](https://github.com/marko-js/marko/pull/3098) [`83e13e9`](https://github.com/marko-js/marko/commit/83e13e93bd8efd477042211962856b8f96cb9011) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tracking of details/dialog open/close state when controllable.

## 6.0.146

### Patch Changes

- [#3096](https://github.com/marko-js/marko/pull/3096) [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support `number` and `number[]` types for `select` and `checkedValue`.

- [#3096](https://github.com/marko-js/marko/pull/3096) [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize controlled values in less cases.

- [#3087](https://github.com/marko-js/marko/pull/3087) [`7bbb9cf`](https://github.com/marko-js/marko/commit/7bbb9cf2c8ad591bffebec41536779fe71d68d14) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Types for <id> tag

- [#3094](https://github.com/marko-js/marko/pull/3094) [`10613af`](https://github.com/marko-js/marko/commit/10613af90c4c5762ff3dca7f73b92849c480da9c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when multiple classes used in an inline optimized native tag class attribute.

- [#3090](https://github.com/marko-js/marko/pull/3090) [`09a4092`](https://github.com/marko-js/marko/commit/09a4092bd6b0575debf34be21f6fdd5a5a37e213) Thanks [@LuLaValva](https://github.com/LuLaValva)! - improve autocomplete for string attributes

- [#3096](https://github.com/marko-js/marko/pull/3096) [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing due to native tag change handlers.

- [#3097](https://github.com/marko-js/marko/pull/3097) [`f774948`](https://github.com/marko-js/marko/commit/f774948773e89c4f7e4564fa2eb1c0cc7569bbfa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Revert a recent change to preserve parenthesized expressions in the compiler.
  This caused a regression through some analysis which did not account for parenthesized expressions.

- [#3096](https://github.com/marko-js/marko/pull/3096) [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize controllable values following the same rules as DOM normalization before triggering change handlers.

- Updated dependencies [[`f774948`](https://github.com/marko-js/marko/commit/f774948773e89c4f7e4564fa2eb1c0cc7569bbfa), [`3efe00f`](https://github.com/marko-js/marko/commit/3efe00f53244a3d9c2558e6926dcea601b9ff838)]:
  - @marko/compiler@5.39.56

## 6.0.145

### Patch Changes

- [#3085](https://github.com/marko-js/marko/pull/3085) [`69db62e`](https://github.com/marko-js/marko/commit/69db62ebf32038b2979d7dc629b7fc0b513fc97c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add dialog closedby type

## 6.0.144

### Patch Changes

- [#3077](https://github.com/marko-js/marko/pull/3077) [`020dfd4`](https://github.com/marko-js/marko/commit/020dfd4bbb780aa83f2233097217d0cb27b3e26a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure browserslist is an optional dependency with bundled babel.

- Updated dependencies [[`020dfd4`](https://github.com/marko-js/marko/commit/020dfd4bbb780aa83f2233097217d0cb27b3e26a)]:
  - @marko/compiler@5.39.53

## 6.0.143

### Patch Changes

- [#3073](https://github.com/marko-js/marko/pull/3073) [`1aabdc3`](https://github.com/marko-js/marko/commit/1aabdc30bb7fa3b82e76a5b4724f469133f14c85) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove direct dependency on babel, refactor to use internal copy.

- Updated dependencies [[`1aabdc3`](https://github.com/marko-js/marko/commit/1aabdc30bb7fa3b82e76a5b4724f469133f14c85)]:
  - @marko/compiler@5.39.51

## 6.0.142

### Patch Changes

- [#3071](https://github.com/marko-js/marko/pull/3071) [`c5d31de`](https://github.com/marko-js/marko/commit/c5d31de1b55b26ffb746b7a03b01f2ce26ba0981) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix babel ast patching logic to work with latest babel.

- Updated dependencies [[`c5d31de`](https://github.com/marko-js/marko/commit/c5d31de1b55b26ffb746b7a03b01f2ce26ba0981)]:
  - @marko/compiler@5.39.50

## 6.0.141

### Patch Changes

- [#3070](https://github.com/marko-js/marko/pull/3070) [`f0b39d0`](https://github.com/marko-js/marko/commit/f0b39d008c48ef2fa2862076143b1154af2f95b7) Thanks [@rturnq](https://github.com/rturnq)! - Add debug runtime error when closure value is not yet defined

- [#3067](https://github.com/marko-js/marko/pull/3067) [`772c84d`](https://github.com/marko-js/marko/commit/772c84dc7562933536bab80d0e285866ccf72444) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with multiple native tag event handler aliases being passed to an element via a spread. Eg `<button ...input onClick() {...}>` where `input` contains `on-click` as a attribute.

- [#3068](https://github.com/marko-js/marko/pull/3068) [`51c2a72`](https://github.com/marko-js/marko/commit/51c2a72ba63c4795299a1d737a9f56b4ad7c9ebb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with known define tags with closures and no other interactivity in the define tag setup.

- [#3070](https://github.com/marko-js/marko/pull/3070) [`12b1b33`](https://github.com/marko-js/marko/commit/12b1b336ff512c22697133ae744ef92283bbb240) Thanks [@rturnq](https://github.com/rturnq)! - Avoid referencing unwritten child section setup functions

- [#3070](https://github.com/marko-js/marko/pull/3070) [`620e483`](https://github.com/marko-js/marko/commit/620e483cdddab0bd69f2fc55bdf8eba9459b29e4) Thanks [@rturnq](https://github.com/rturnq)! - Prevent treating serialized value signals as pure

## 6.0.140

### Patch Changes

- [#3064](https://github.com/marko-js/marko/pull/3064) [`f55f571`](https://github.com/marko-js/marko/commit/f55f571a30bf70c358efcb7fad5e9c9bdc5ed686) Thanks [@rturnq](https://github.com/rturnq)! - Unify hoisted custom tag vars with native tag refs

- [#3064](https://github.com/marko-js/marko/pull/3064) [`15efc9e`](https://github.com/marko-js/marko/commit/15efc9eab869b6e5140bd951324004c781843d38) Thanks [@rturnq](https://github.com/rturnq)! - Fix loop key serializing when used in a function

- [#3064](https://github.com/marko-js/marko/pull/3064) [`aeec614`](https://github.com/marko-js/marko/commit/aeec614c5b3c3fc3ab34ccbdc7f1fcc3a47b7198) Thanks [@rturnq](https://github.com/rturnq)! - Exclude change handlers from rest bindings

## 6.0.139

### Patch Changes

- [#3059](https://github.com/marko-js/marko/pull/3059) [`40d0b52`](https://github.com/marko-js/marko/commit/40d0b528a616fae251a99d70cb2df54aee08d94b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where serialize reason was not cleared across renders leading to over serialization.

- [#3059](https://github.com/marko-js/marko/pull/3059) [`40d0b52`](https://github.com/marko-js/marko/commit/40d0b528a616fae251a99d70cb2df54aee08d94b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid giving dynamic native tag content a params serialize reason.

## 6.0.138

### Patch Changes

- [#3057](https://github.com/marko-js/marko/pull/3057) [`8d77da5`](https://github.com/marko-js/marko/commit/8d77da552454518a69aa2f5720fe179883571b99) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Dynamic native tag compat fixes.

## 6.0.137

### Patch Changes

- [#3055](https://github.com/marko-js/marko/pull/3055) [`f86e980`](https://github.com/marko-js/marko/commit/f86e980c6941a4e06136aa20d8bd2fe7a632611a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve await tag types.

## 6.0.136

### Patch Changes

- [#3053](https://github.com/marko-js/marko/pull/3053) [`6df8ff8`](https://github.com/marko-js/marko/commit/6df8ff8d2f01f97cf5131a3c5a53d558ee325111) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix serializing nested destructures of a rest binding.

- [#3052](https://github.com/marko-js/marko/pull/3052) [`f47a62e`](https://github.com/marko-js/marko/commit/f47a62e824edc683c0788fb3f24fcda4d569a5f5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where assignments to tag variables which did not otherwise get a section were being incorrectly removed.

## 6.0.135

### Patch Changes

- [#3051](https://github.com/marko-js/marko/pull/3051) [`e31adc0`](https://github.com/marko-js/marko/commit/e31adc0511d856bf9bf506acf0d489767be29cbe) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix aliases in another section incorrectly causing a binding to be seen as declared / non nullable.

- [#3049](https://github.com/marko-js/marko/pull/3049) [`255769d`](https://github.com/marko-js/marko/commit/255769d1023d3c468947228fc690fde82feb650e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue assigning to unused binding.

## 6.0.134

### Patch Changes

- [#3046](https://github.com/marko-js/marko/pull/3046) [`22724da`](https://github.com/marko-js/marko/commit/22724da052a7ab921ca1995c3347adc48184e23e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize input references for known define tag usage.

- [#3048](https://github.com/marko-js/marko/pull/3048) [`e0acbe3`](https://github.com/marko-js/marko/commit/e0acbe36ee4e0c885077a837e58a69b855cd3a5e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure canonical signal used for closure references.

## 6.0.133

### Patch Changes

- [#3044](https://github.com/marko-js/marko/pull/3044) [`d581cd9`](https://github.com/marko-js/marko/commit/d581cd9ebb2705c62a658dfcb677fca5fffd3d1b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with local attribute tag params overwriting parent section params binding.

- [#3044](https://github.com/marko-js/marko/pull/3044) [`2a43f7e`](https://github.com/marko-js/marko/commit/2a43f7e4147553779133a94c88f8c965fc8dd19f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve logic around building up analyzed watch files.

- [#3042](https://github.com/marko-js/marko/pull/3042) [`22326da`](https://github.com/marko-js/marko/commit/22326da0a2ef04199143b828272d677036aea74c) Thanks [@rturnq](https://github.com/rturnq)! - Fix controllable text inputs when spreading value and valueChange

- Updated dependencies [[`2a43f7e`](https://github.com/marko-js/marko/commit/2a43f7e4147553779133a94c88f8c965fc8dd19f)]:
  - @marko/compiler@5.39.48

## 6.0.132

### Patch Changes

- [#3040](https://github.com/marko-js/marko/pull/3040) [`8b1ca06`](https://github.com/marko-js/marko/commit/8b1ca06c60e56e0b8cb8c5695b0bde1058880694) Thanks [@rturnq](https://github.com/rturnq)! - Fix for index when using by

- [#3040](https://github.com/marko-js/marko/pull/3040) [`21e5182`](https://github.com/marko-js/marko/commit/21e51825cb5a92ac4d30dfc6495145f9774c5f2f) Thanks [@rturnq](https://github.com/rturnq)! - Fix know property spreads and rest

## 6.0.131

### Patch Changes

- [#3036](https://github.com/marko-js/marko/pull/3036) [`68738ea`](https://github.com/marko-js/marko/commit/68738ea8959f09eebeaa856165ffc5beeccb452b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with registering default event handlers before a spread on a native tag.

## 6.0.130

### Patch Changes

- [#3035](https://github.com/marko-js/marko/pull/3035) [`35e25b0`](https://github.com/marko-js/marko/commit/35e25b04faab0c6782b12f037450eec95270e189) Thanks [@rturnq](https://github.com/rturnq)! - Fix known rest attribute tag duplication

- [#3032](https://github.com/marko-js/marko/pull/3032) [`f424e4e`](https://github.com/marko-js/marko/commit/f424e4e8a86b57eb83f03160f2bc39cd2aed6a5b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix cases where compiler was not storing section information with scope reads.

- [#3035](https://github.com/marko-js/marko/pull/3035) [`291dea8`](https://github.com/marko-js/marko/commit/291dea8d085c3c04127d42df3d786be878c7e29e) Thanks [@rturnq](https://github.com/rturnq)! - Fix known spreads with rest dropping source reference

- [#3034](https://github.com/marko-js/marko/pull/3034) [`1ed1b4b`](https://github.com/marko-js/marko/commit/1ed1b4bc7c3da6774f901dd55149d1f30cc333f7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix circular downstream reference issue when spreading to a dynamic tag.

- [#3034](https://github.com/marko-js/marko/pull/3034) [`ec12e53`](https://github.com/marko-js/marko/commit/ec12e53bd583cbf468eb6ed9bae1d83375ddd8c6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when rendering a define tag with no body content.

## 6.0.129

### Patch Changes

- [#3024](https://github.com/marko-js/marko/pull/3024) [`f634f38`](https://github.com/marko-js/marko/commit/f634f38d6dfffd72c23b4ec7e7bf5596ebd0b5de) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use compiler modules api to read CWD in interop code.

- Updated dependencies [[`f634f38`](https://github.com/marko-js/marko/commit/f634f38d6dfffd72c23b4ec7e7bf5596ebd0b5de)]:
  - @marko/compiler@5.39.46

## 6.0.128

### Patch Changes

- [#3022](https://github.com/marko-js/marko/pull/3022) [`907c87c`](https://github.com/marko-js/marko/commit/907c87ca06c8657007c12cfc8ed752142a216443) Thanks [@rturnq](https://github.com/rturnq)! - Fix multiple dynamic closures losing scope in server render

## 6.0.127

### Patch Changes

- [#3021](https://github.com/marko-js/marko/pull/3021) [`b2eb4e9`](https://github.com/marko-js/marko/commit/b2eb4e9925d890c721b5065659babd54dec02dbe) Thanks [@rturnq](https://github.com/rturnq)! - Optimize pure const signals which cache downstream as plain functions

- [#2993](https://github.com/marko-js/marko/pull/2993) [`897a00d`](https://github.com/marko-js/marko/commit/897a00dcfe1fe1532a84aab0eff6ebd41e293ec0) Thanks [@rturnq](https://github.com/rturnq)! - Optimize spreads through a wrapper tag to a known tag into direct calls

- [#3019](https://github.com/marko-js/marko/pull/3019) [`d694b03`](https://github.com/marko-js/marko/commit/d694b03c936f6d8b102e469b5bf9f56e54ad23fd) Thanks [@rturnq](https://github.com/rturnq)! - Optimize serialization to only send non-empty or referenced scopes

- [#3019](https://github.com/marko-js/marko/pull/3019) [`e153684`](https://github.com/marko-js/marko/commit/e1536842785d989f69007c20c0e73474d6a8b9f5) Thanks [@rturnq](https://github.com/rturnq)! - Fix branch scope serialization for only child if and for tags

- [#3019](https://github.com/marko-js/marko/pull/3019) [`299a0e1`](https://github.com/marko-js/marko/commit/299a0e120d1f1363173e19a48e448157fe77172e) Thanks [@rturnq](https://github.com/rturnq)! - Optimize loop key references as constants

## 6.0.126

### Patch Changes

- [#3015](https://github.com/marko-js/marko/pull/3015) [`c1f5de7`](https://github.com/marko-js/marko/commit/c1f5de7c0739b5d96a068e5ecc21a7f5140c2f35) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support "renderer" templates in class/tags interop.

## 6.0.125

### Patch Changes

- [#3012](https://github.com/marko-js/marko/pull/3012) [`7ec9683`](https://github.com/marko-js/marko/commit/7ec9683b16a5206bfb8218e9512c5db1487bfb6f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Ignore comments for only child conditional optimization

- [#3004](https://github.com/marko-js/marko/pull/3004) [`19815e9`](https://github.com/marko-js/marko/commit/19815e95bc716cbf03e594f764efbe53221e3bdd) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix object destructures with spreads and change handlers

- [#3014](https://github.com/marko-js/marko/pull/3014) [`560d6a0`](https://github.com/marko-js/marko/commit/560d6a0bc9c78b3d584cc7199f5ab45ff679ff56) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix tags api runtime import from interop translator.

## 6.0.124

### Patch Changes

- [#3010](https://github.com/marko-js/marko/pull/3010) [`d293abe`](https://github.com/marko-js/marko/commit/d293abe8bff16440c624f955beb93f7398601be7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure tags api runtime loaded when going through tags api compat layer.

## 6.0.123

### Patch Changes

- [#3007](https://github.com/marko-js/marko/pull/3007) [`3769e43`](https://github.com/marko-js/marko/commit/3769e43c4317c7a832f8f74a55f740b30f1005f1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid interop feature checking attributes for "rawOpenTag" tags (style, import, etc).

- [#3009](https://github.com/marko-js/marko/pull/3009) [`e7a0b33`](https://github.com/marko-js/marko/commit/e7a0b337adf505f8467ab302c0c9bf75e0f168f4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize input passed from tags api to class api component via the Marko 6 serializer.

## 6.0.122

### Patch Changes

- [#3001](https://github.com/marko-js/marko/pull/3001) [`792dd1d`](https://github.com/marko-js/marko/commit/792dd1d5d193554889f7ba6e734c1730b947cf2d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose Marko target api on compiled meta data.

- [#2999](https://github.com/marko-js/marko/pull/2999) [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add style block as tag api interop heuristic.

- [#2999](https://github.com/marko-js/marko/pull/2999) [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for "use class" comment to opt into to class api when exclusive `tags` folders prefer tags api.

- [#2999](https://github.com/marko-js/marko/pull/2999) [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add exclusive `tags` folder discovery as a "prefer tags api" heuristic in interop mode.

- Updated dependencies [[`792dd1d`](https://github.com/marko-js/marko/commit/792dd1d5d193554889f7ba6e734c1730b947cf2d), [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db), [`d2f437b`](https://github.com/marko-js/marko/commit/d2f437bf7118c3160a4f4c9cf977b8396d9fc8db)]:
  - @marko/compiler@5.39.45

## 6.0.121

### Patch Changes

- [#2996](https://github.com/marko-js/marko/pull/2996) [`1a65ff3`](https://github.com/marko-js/marko/commit/1a65ff3f4ed31b1e3fab37328962950db28a68e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move strip types logic to be after transform phase.

- [#2994](https://github.com/marko-js/marko/pull/2994) [`1bf2788`](https://github.com/marko-js/marko/commit/1bf2788042fd3e6928303c5782909612a59c5206) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where variables from pruned server/client statements were becoming implicit globals (now injects local undefined variables).

- [#2996](https://github.com/marko-js/marko/pull/2996) [`2a23dec`](https://github.com/marko-js/marko/commit/2a23decc64b3dbfea024241b1301dba7f6d69679) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Run parse hooks after the main parse phase is complete.

- Updated dependencies [[`1a65ff3`](https://github.com/marko-js/marko/commit/1a65ff3f4ed31b1e3fab37328962950db28a68e6), [`1bf2788`](https://github.com/marko-js/marko/commit/1bf2788042fd3e6928303c5782909612a59c5206), [`2a23dec`](https://github.com/marko-js/marko/commit/2a23decc64b3dbfea024241b1301dba7f6d69679)]:
  - @marko/compiler@5.39.44

## 6.0.120

### Patch Changes

- [#2982](https://github.com/marko-js/marko/pull/2982) [`40413b7`](https://github.com/marko-js/marko/commit/40413b7da9d7920abda8e51f8b73fd2417b8e123) Thanks [@rturnq](https://github.com/rturnq)! - Handle updating closures in a pending await and delay running renders in pending scopes

- [#2991](https://github.com/marko-js/marko/pull/2991) [`1085a19`](https://github.com/marko-js/marko/commit/1085a19fd26eeb7aac8ee209d852c8d536a2387d) Thanks [@rturnq](https://github.com/rturnq)! - Ensure parent branch is set on async branches

## 6.0.119

### Patch Changes

- [#2987](https://github.com/marko-js/marko/pull/2987) [`8cdeb6b`](https://github.com/marko-js/marko/commit/8cdeb6bb1d948ba2fb52299d9c543a59f29dc482) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression with text only tags (textarea/title) with a spread and no body content.

## 6.0.118

### Patch Changes

- [#2980](https://github.com/marko-js/marko/pull/2980) [`f9cf89f`](https://github.com/marko-js/marko/commit/f9cf89f37d16b1182d609e52be2519cd452cae5f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix types for html-\* tags.

- [#2983](https://github.com/marko-js/marko/pull/2983) [`66ccfd8`](https://github.com/marko-js/marko/commit/66ccfd8e8f4ea277fb504464afca79b7ee6245d4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rename \_to_text helper to \_escape_text on the server.

- [#2983](https://github.com/marko-js/marko/pull/2983) [`3de60b9`](https://github.com/marko-js/marko/commit/3de60b9c82f4c31109ab6e1e9c6cfad23ca22e7e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove unused nullable tag name optimization.

- [#2983](https://github.com/marko-js/marko/pull/2983) [`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move title tag logic into native tag translator.

- [#2978](https://github.com/marko-js/marko/pull/2978) [`55fd324`](https://github.com/marko-js/marko/commit/55fd324c3f4ea00535856c7719f8b4c46f55de40) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update compiler to avoid mutating translator visitors.

- [#2985](https://github.com/marko-js/marko/pull/2985) [`762377b`](https://github.com/marko-js/marko/commit/762377bacd5a237807d23f69f88ab51f5234a93e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor html-script and html-style to share logic with native tag translation.

- [#2983](https://github.com/marko-js/marko/pull/2983) [`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Normalize taglib ids to be consistent with register ids and across Marko 5/6.

- [#2984](https://github.com/marko-js/marko/pull/2984) [`17c4ba7`](https://github.com/marko-js/marko/commit/17c4ba7edfa3f38b9fc653aafc4b244258299519) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support default nonce attribute on html-script and html-style when rendered client side if cspNonce is available/serialized to the client $global.

- [#2981](https://github.com/marko-js/marko/pull/2981) [`6709f4c`](https://github.com/marko-js/marko/commit/6709f4cdbe9c49cf1d9dfa77813c5949f8400bba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move textarea normalization to be pre-analyze.

- Updated dependencies [[`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341), [`55fd324`](https://github.com/marko-js/marko/commit/55fd324c3f4ea00535856c7719f8b4c46f55de40), [`fdc46fb`](https://github.com/marko-js/marko/commit/fdc46fb3e762595a43fd1fa2f714af7f8819d341)]:
  - @marko/compiler@5.39.43

## 6.0.117

### Patch Changes

- [#2976](https://github.com/marko-js/marko/pull/2976) [`36aa6fb`](https://github.com/marko-js/marko/commit/36aa6fbf9d7b052fc8acffa841cbae27f81783c0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where the ...rest alias optimization was applied incorrectly when there exists unrelated property aliases.

## 6.0.116

### Patch Changes

- [#2973](https://github.com/marko-js/marko/pull/2973) [`abcd809`](https://github.com/marko-js/marko/commit/abcd80909115c19303513607740101380ccd1b7f) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix dynamic interpolations in `<title>` tag

- [#2969](https://github.com/marko-js/marko/pull/2969) [`41753e6`](https://github.com/marko-js/marko/commit/41753e60393f77bc6ac4392319297c4670ae9da6) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add `xmlns=` attribute to `<svg>` types

- [#2974](https://github.com/marko-js/marko/pull/2974) [`bf3dc6b`](https://github.com/marko-js/marko/commit/bf3dc6b1aa8ee8f5543d33b60fd64d1d6f5521d9) Thanks [@rturnq](https://github.com/rturnq)! - Improve excluded property aliases

## 6.0.115

### Patch Changes

- [#2967](https://github.com/marko-js/marko/pull/2967) [`d3d25c8`](https://github.com/marko-js/marko/commit/d3d25c8ba3e5ac8d1aa35c8e6d3b87784c50cd92) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with duplicate attributes on native tags.

## 6.0.114

### Patch Changes

- [#2964](https://github.com/marko-js/marko/pull/2964) [`412e371`](https://github.com/marko-js/marko/commit/412e371cf24e23f992c19aee8c9706e2085f4f47) Thanks [@rturnq](https://github.com/rturnq)! - Unify inline placeholder and await placeholders

- [#2966](https://github.com/marko-js/marko/pull/2966) [`8e1a65e`](https://github.com/marko-js/marko/commit/8e1a65efcc586226424ad05973516f88f2501c98) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow await tag params to be bundled separately from the await tag content.

- [#2963](https://github.com/marko-js/marko/pull/2963) [`0c4154c`](https://github.com/marko-js/marko/commit/0c4154c93bd75f71b059a75f353052f79a7b6055) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Encode resume effects as a string to reduce HTML bytes and fix browser compatibility issue with large effect lists.

## 6.0.113

### Patch Changes

- [#2961](https://github.com/marko-js/marko/pull/2961) [`a6ff06d`](https://github.com/marko-js/marko/commit/a6ff06da037b839758e445ebbc9294cd839c9c3f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid walking for comment markers when runtime is loaded, it should always be done by the inline script and was causing a race condition where a scope could be incorrectly duplicated.

## 6.0.112

### Patch Changes

- [#2955](https://github.com/marko-js/marko/pull/2955) [`2cb7418`](https://github.com/marko-js/marko/commit/2cb7418850b5eb792b115710564d2cd4272f6856) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add cspNonce by default to html-script and html-style.

## 6.0.111

### Patch Changes

- [#2953](https://github.com/marko-js/marko/pull/2953) [`f79163d`](https://github.com/marko-js/marko/commit/f79163dc0e54e3295c0f7e7efddca2eda226328f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize resume visitor code for bundle size.

- [#2953](https://github.com/marko-js/marko/pull/2953) [`3fbead1`](https://github.com/marko-js/marko/commit/3fbead1b58933f968a3aa6e821cf054095fd94eb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor resume runtime to avoid executing other render and effect code in the queue when resuming.

## 6.0.110

### Patch Changes

- [#2951](https://github.com/marko-js/marko/pull/2951) [`1a2208e`](https://github.com/marko-js/marko/commit/1a2208e86aa8d67fd8d18b7ad3af9df95e833d87) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add compile error for hoisted define tag references.

- [#2951](https://github.com/marko-js/marko/pull/2951) [`64d77e7`](https://github.com/marko-js/marko/commit/64d77e7668a25595286a8164eb1083edbdd17227) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid enabling the catch runtime multiple times.

- [#2951](https://github.com/marko-js/marko/pull/2951) [`1a2208e`](https://github.com/marko-js/marko/commit/1a2208e86aa8d67fd8d18b7ad3af9df95e833d87) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with circular define tag references.

## 6.0.109

### Patch Changes

- [#2948](https://github.com/marko-js/marko/pull/2948) [`4a9d9dd`](https://github.com/marko-js/marko/commit/4a9d9dd563293c0856482f8465a92bf9b5645d87) Thanks [@rturnq](https://github.com/rturnq)! - perf: inline content branch calls

- [#2949](https://github.com/marko-js/marko/pull/2949) [`6648a22`](https://github.com/marko-js/marko/commit/6648a2229084e3ae431c175fb283e41b9bb1dab5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow compiler import helper to be used outside of translate.

- Updated dependencies [[`6648a22`](https://github.com/marko-js/marko/commit/6648a2229084e3ae431c175fb283e41b9bb1dab5)]:
  - @marko/compiler@5.39.42

## 6.0.108

### Patch Changes

- [#2946](https://github.com/marko-js/marko/pull/2946) [`956b82d`](https://github.com/marko-js/marko/commit/956b82d4bd053c8b0f7c8ee51e35bd467d97fe96) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression when a for loop closure removes all items.

## 6.0.107

### Patch Changes

- [#2943](https://github.com/marko-js/marko/pull/2943) [`f832f91`](https://github.com/marko-js/marko/commit/f832f91d7cc3afec2b054882b472d1b5eb11f1e6) Thanks [@rturnq](https://github.com/rturnq)! - Fix incorrect loop scope accessor in production builds

## 6.0.106

### Patch Changes

- [#2941](https://github.com/marko-js/marko/pull/2941) [`31a199e`](https://github.com/marko-js/marko/commit/31a199e974a9a7986f1534c8b37b0d2bdae791ff) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix referencing $global in production client side renders.

## 6.0.105

### Patch Changes

- [#2937](https://github.com/marko-js/marko/pull/2937) [`498dd11`](https://github.com/marko-js/marko/commit/498dd11f4cf46ee3848a1915307888c2cad4811d) Thanks [@rturnq](https://github.com/rturnq)! - Unify loop/conditonal scopes and prevent serializing them if the associated markers are written

- [#2940](https://github.com/marko-js/marko/pull/2940) [`cfbf7ed`](https://github.com/marko-js/marko/commit/cfbf7ed008ad4a195971faa5a016388fe6048d55) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix state execution order regression in dev mode.

## 6.0.104

### Patch Changes

- [#2935](https://github.com/marko-js/marko/pull/2935) [`28df752`](https://github.com/marko-js/marko/commit/28df752dd94494225d0b172e49d5b7bb0f1ace80) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where content could be flushed after the serializer caused the stream to abort with an error.

## 6.0.103

### Patch Changes

- [#2932](https://github.com/marko-js/marko/pull/2932) [`c285cd1`](https://github.com/marko-js/marko/commit/c285cd123d98766fb11a225f845f73a82807d9f6) Thanks [@rturnq](https://github.com/rturnq)! - Use identifiers for scope accessors and encode them as integers in client templates

- [#2933](https://github.com/marko-js/marko/pull/2933) [`0247892`](https://github.com/marko-js/marko/commit/0247892da85d73c671850e58d00ee3f8fc45b344) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve error messaging when exclusive change handlers are specified on native elements.

- [#2933](https://github.com/marko-js/marko/pull/2933) [`d25a5a5`](https://github.com/marko-js/marko/commit/d25a5a57c53149b6dd17d8ebffed2461d7c282bf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add dev mode validation for dynamic tag names.

- [#2933](https://github.com/marko-js/marko/pull/2933) [`ac1c8dc`](https://github.com/marko-js/marko/commit/ac1c8dc67d152eb93d3e968731437381572a267e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve errors for duplicate declarations for tag variables.

## 6.0.102

### Patch Changes

- [#2931](https://github.com/marko-js/marko/pull/2931) [`258306f`](https://github.com/marko-js/marko/commit/258306f6fd5b3cf1e3d0c06f99c61a3c473dc632) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue assigning to aliased tag variables.

- [#2926](https://github.com/marko-js/marko/pull/2926) [`ca2d1dc`](https://github.com/marko-js/marko/commit/ca2d1dc1ca0c0d3320f73ad1ccf910483b72841b) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update error cases for if tag

- [#2930](https://github.com/marko-js/marko/pull/2930) [`f5f34c6`](https://github.com/marko-js/marko/commit/f5f34c63e7c14a182fb79be0e370fca7b8c36825) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for resuming dynamic tag native events.

## 6.0.101

### Patch Changes

- [#2927](https://github.com/marko-js/marko/pull/2927) [`7598ad3`](https://github.com/marko-js/marko/commit/7598ad320a4c24256c46ae399040eb836ad4af01) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix analysis of exported functions.

## 6.0.100

### Patch Changes

- [#2923](https://github.com/marko-js/marko/pull/2923) [`5ce5231`](https://github.com/marko-js/marko/commit/5ce523177bf9c4ff01f47fd726a163f19ba2dec7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with source tracking being broken with destructured aliases.

- [#2923](https://github.com/marko-js/marko/pull/2923) [`852974b`](https://github.com/marko-js/marko/commit/852974ba7b3db7da93e06db79e452a8282c92b7c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure let tag with change handler properly tracks reactive sources.

## 6.0.99

### Patch Changes

- [#2921](https://github.com/marko-js/marko/pull/2921) [`279eaad`](https://github.com/marko-js/marko/commit/279eaad827775332b150ccd6d5aa40e987f2c3e8) Thanks [@rturnq](https://github.com/rturnq)! - Loosen assignment check to allow any function parent

- [#2920](https://github.com/marko-js/marko/pull/2920) [`2bed9ef`](https://github.com/marko-js/marko/commit/2bed9ef7d7ba59ac65773be2424cef33ea4623f9) Thanks [@rturnq](https://github.com/rturnq)! - Consistently read latest value from let tags

## 6.0.98

### Patch Changes

- [#2918](https://github.com/marko-js/marko/pull/2918) [`baf830b`](https://github.com/marko-js/marko/commit/baf830b6b76cc5dc5f104280185952830b881f71) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue removing if statements which rendered no content.

## 6.0.97

### Patch Changes

- [#2917](https://github.com/marko-js/marko/pull/2917) [`8f82e28`](https://github.com/marko-js/marko/commit/8f82e2855fe322fcfa206cbea4dcae3230d5b6ef) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix circular issue when serializing functions.

- [#2912](https://github.com/marko-js/marko/pull/2912) [`917c88e`](https://github.com/marko-js/marko/commit/917c88ed23955bbf68cf9e19382315345974e79d) Thanks [@rturnq](https://github.com/rturnq)! - Avoid calling script functions with scope argument unnecessarily

- [#2913](https://github.com/marko-js/marko/pull/2913) [`280f4d3`](https://github.com/marko-js/marko/commit/280f4d3141a3fcbd1ec2c6e95c8db6613f9eff1b) Thanks [@rturnq](https://github.com/rturnq)! - Ensure increment and decrement assignments don't prune change handler bindings

- [#2916](https://github.com/marko-js/marko/pull/2916) [`5963a78`](https://github.com/marko-js/marko/commit/5963a7894425d4993de2104e5bcbf6d3ffda6651) Thanks [@rturnq](https://github.com/rturnq)! - Fix duplicate setup identifier when hoisting

## 6.0.96

### Patch Changes

- [#2909](https://github.com/marko-js/marko/pull/2909) [`43a88eb`](https://github.com/marko-js/marko/commit/43a88ebab65f8e1d781e15f7cfb9a215e52ed75f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues printing optional member expressions.

- [#2908](https://github.com/marko-js/marko/pull/2908) [`e77008a`](https://github.com/marko-js/marko/commit/e77008a63431539e04cc1abc28fe2920728e68b5) Thanks [@rturnq](https://github.com/rturnq)! - Add compile error when referencing tag variable in providing tag's attributes

## 6.0.95

### Patch Changes

- [#2906](https://github.com/marko-js/marko/pull/2906) [`af067b7`](https://github.com/marko-js/marko/commit/af067b737c4b8684b8d56b14d3d96266b7e61d9d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add compile error when assigning to tag var/param outside a function.

- [#2906](https://github.com/marko-js/marko/pull/2906) [`c6a9c12`](https://github.com/marko-js/marko/commit/c6a9c125e82d9a1fbb158677cc8c26a94d80e2ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with incorrect babel scopes after stripping types.

- [#2906](https://github.com/marko-js/marko/pull/2906) [`355d5fd`](https://github.com/marko-js/marko/commit/355d5fd3c2284b8c149047002b95f16157573334) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure function references are a subset of the expression references.

- Updated dependencies [[`c6a9c12`](https://github.com/marko-js/marko/commit/c6a9c125e82d9a1fbb158677cc8c26a94d80e2ec)]:
  - @marko/compiler@5.39.41

## 6.0.94

### Patch Changes

- [#2904](https://github.com/marko-js/marko/pull/2904) [`006d1a5`](https://github.com/marko-js/marko/commit/006d1a55cf42179fdc48974e409d1dc7c4564fcb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where value serialized because of function closure was not serializing owner scopes.

## 6.0.93

### Patch Changes

- [#2900](https://github.com/marko-js/marko/pull/2900) [`d81c1ed`](https://github.com/marko-js/marko/commit/d81c1edb2ba2423c33e9a28d1e5f16e6ea973e8c) Thanks [@rturnq](https://github.com/rturnq)! - Fix native tag var when used before defined in same scope
  Fix custom tag hoists
  Error when reading hoisted values during render phase
  Assert hoisted values are functions in dev mode

- [#2902](https://github.com/marko-js/marko/pull/2902) [`4aa8120`](https://github.com/marko-js/marko/commit/4aa8120f1ed33fbf44639bf6b84239ba576db8ac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid storing client scope id counter on $global.

- [#2902](https://github.com/marko-js/marko/pull/2902) [`0807d31`](https://github.com/marko-js/marko/commit/0807d31b1b01bed64c96d2ad465bd612f1dfe9cc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where a let tag that depends on other values was incorrectly re-running when resumed from the server even without a change handler.

## 6.0.92

### Patch Changes

- [#2898](https://github.com/marko-js/marko/pull/2898) [`08c0604`](https://github.com/marko-js/marko/commit/08c060470f56d261ae5f7cee5dc0effc1194c31a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with text normalization helper that was breaking textareas (and similar text content tags) with leading dynamic placeholder content.

## 6.0.91

### Patch Changes

- [#2897](https://github.com/marko-js/marko/pull/2897) [`5161e7a`](https://github.com/marko-js/marko/commit/5161e7a9c919b9f3ee74239fb64280c4d1dd9f74) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Show debug warnings when duplicate for loop keys are used.

- [#2892](https://github.com/marko-js/marko/pull/2892) [`06c1707`](https://github.com/marko-js/marko/commit/06c1707469cac8da51e2f22f300efeda83878fbd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Error message when using Event.currentTarget api in a delegated event.

## 6.0.90

### Patch Changes

- [#2889](https://github.com/marko-js/marko/pull/2889) [`f0e0eb5`](https://github.com/marko-js/marko/commit/f0e0eb5885e3adda1765cc7ed1cfa2b3581591f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where multiple serialize mutation assignments were not correctly being wrapped with parens.

- [#2889](https://github.com/marko-js/marko/pull/2889) [`f0e0eb5`](https://github.com/marko-js/marko/commit/f0e0eb5885e3adda1765cc7ed1cfa2b3581591f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure that await tag client runtime enables branch walking.

## 6.0.89

### Patch Changes

- [#2887](https://github.com/marko-js/marko/pull/2887) [`38aa757`](https://github.com/marko-js/marko/commit/38aa75777f08005e53cfcae0b7ac3cbfac16c4c0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where the resume walker was incorrectly stopping when an incomplete placeholder was ended.

## 6.0.88

### Patch Changes

- [#2886](https://github.com/marko-js/marko/pull/2886) [`d6e7a1d`](https://github.com/marko-js/marko/commit/d6e7a1d10ea2ec70e7cb81cb55fd5f241bd1051d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix attribute tags not being included in pre analyze transforms.

- [#2884](https://github.com/marko-js/marko/pull/2884) [`c1d752c`](https://github.com/marko-js/marko/commit/c1d752cf9c14f066a390eb7d6b7e50c6eeedbd65) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where client side placeholders were not clearing batched effects, causing extra execution.

- [#2884](https://github.com/marko-js/marko/pull/2884) [`c1d752c`](https://github.com/marko-js/marko/commit/c1d752cf9c14f066a390eb7d6b7e50c6eeedbd65) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue moving @placeholder/@catch content when the replacement range was not yet flushed.

## 6.0.87

### Patch Changes

- [#2882](https://github.com/marko-js/marko/pull/2882) [`90f9738`](https://github.com/marko-js/marko/commit/90f9738c7b557fb797afeb40a597bb0b3e0760df) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix support for assignment patterns.

- [`eb77489`](https://github.com/marko-js/marko/commit/eb77489b58eb880ce8ca43cc4e7a858a5515a438) Thanks [@rturnq](https://github.com/rturnq)! - Fix regression with bundle load before inline runtime

## 6.0.86

### Patch Changes

- [#2876](https://github.com/marko-js/marko/pull/2876) [`a774ed6`](https://github.com/marko-js/marko/commit/a774ed6a8d5fdc0b54ff31f373803ea7dc0cdd0b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with invalid serialize guard references.

## 6.0.85

### Patch Changes

- [#2875](https://github.com/marko-js/marko/pull/2875) [`8f66850`](https://github.com/marko-js/marko/commit/8f66850f57767a77815a9da6141a385f6aa89829) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid writing unnecessary param signals.

- [#2873](https://github.com/marko-js/marko/pull/2873) [`0b9d0a8`](https://github.com/marko-js/marko/commit/0b9d0a8f0c676f07e8fd5a564f879850dd6cab52) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid writing signals with no statements.

## 6.0.84

### Patch Changes

- [#2871](https://github.com/marko-js/marko/pull/2871) [`826a1a9`](https://github.com/marko-js/marko/commit/826a1a95ea44159156720fc125eb9e270c7d1245) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix invalid renderer id check in prod builds.

## 6.0.83

### Patch Changes

- [#2867](https://github.com/marko-js/marko/pull/2867) [`3cb6721`](https://github.com/marko-js/marko/commit/3cb6721830831cdfda891bb38e636da70c17b5c4) Thanks [@rturnq](https://github.com/rturnq)! - Escape grave (`) characters in template literals

- [#2864](https://github.com/marko-js/marko/pull/2864) [`1e75400`](https://github.com/marko-js/marko/commit/1e7540087720e748d0f7889f10ace4ddf93a4f80) Thanks [@rturnq](https://github.com/rturnq)! - Ensure serialize reason is set before child call in server compilation

- [#2870](https://github.com/marko-js/marko/pull/2870) [`c7fe62e`](https://github.com/marko-js/marko/commit/c7fe62e66b1d06f2163004a929380d3e7b0aedd9) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Improve types for CSS properties

- [#2869](https://github.com/marko-js/marko/pull/2869) [`cc266e8`](https://github.com/marko-js/marko/commit/cc266e8dee398095d456fbaff8b9c493a91c6c28) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix some edge cases around serialize reason generation.

- [#2868](https://github.com/marko-js/marko/pull/2868) [`3e55ba6`](https://github.com/marko-js/marko/commit/3e55ba6aa16977fe5244fb5561391769084365e2) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Increase specificity of dynamic tag normalization

- [#2869](https://github.com/marko-js/marko/pull/2869) [`df93413`](https://github.com/marko-js/marko/commit/df93413c5785d4f12fe4c0899de69a167b77bc44) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - A "let" tag without assignments should not be seen as a stateful source.

## 6.0.82

### Patch Changes

- [#2863](https://github.com/marko-js/marko/pull/2863) [`1d898d0`](https://github.com/marko-js/marko/commit/1d898d08b19ceeb7f078a23c1924db641eba161f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with multiple renders into the same runtime.

- [#2861](https://github.com/marko-js/marko/pull/2861) [`97e9ae8`](https://github.com/marko-js/marko/commit/97e9ae894abd8ce420d4c8eff04bbec75b60a8ae) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with invalid html compilation output when having param only serialize reasons.

## 6.0.81

### Patch Changes

- [#2859](https://github.com/marko-js/marko/pull/2859) [`22112e5`](https://github.com/marko-js/marko/commit/22112e524cf12baf0b119a5ad3417145459a159c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure markoOpts is always accurate when running child template analysis.

- [#2857](https://github.com/marko-js/marko/pull/2857) [`13e5007`](https://github.com/marko-js/marko/commit/13e50070594b75a0fc03233b4b93ea0a6af390ca) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update type definitions for `<log>` and `<debug>` tags

- [#2859](https://github.com/marko-js/marko/pull/2859) [`e12aa2e`](https://github.com/marko-js/marko/commit/e12aa2e79dfa2e38d721d64857c0496b0bfcc84f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Track reasons for function closure serialization and add appropriate guards.

- [#2859](https://github.com/marko-js/marko/pull/2859) [`e12aa2e`](https://github.com/marko-js/marko/commit/e12aa2e79dfa2e38d721d64857c0496b0bfcc84f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Track downstream serialize reasons for attribute tags.

- Updated dependencies [[`22112e5`](https://github.com/marko-js/marko/commit/22112e524cf12baf0b119a5ad3417145459a159c)]:
  - @marko/compiler@5.39.40

## 6.0.80

### Patch Changes

- [#2850](https://github.com/marko-js/marko/pull/2850) [`d5224b0`](https://github.com/marko-js/marko/commit/d5224b01512827784949a7816d5b6cf3d2a81826) Thanks [@rturnq](https://github.com/rturnq)! - Guard param serialize reasons and avoid registering body content for stateless attribute tags

## 6.0.79

### Patch Changes

- [#2855](https://github.com/marko-js/marko/pull/2855) [`29173ce`](https://github.com/marko-js/marko/commit/29173ced3806d932eb05dc14002fc4969ef4ac6b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure scopes are crawled before stripping types.

- Updated dependencies [[`29173ce`](https://github.com/marko-js/marko/commit/29173ced3806d932eb05dc14002fc4969ef4ac6b)]:
  - @marko/compiler@5.39.39

## 6.0.78

### Patch Changes

- [#2853](https://github.com/marko-js/marko/pull/2853) [`b52a62f`](https://github.com/marko-js/marko/commit/b52a62f3ae5d07bee23685289aec169476820f69) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure stripTypes compiler option is applied when targeting source output.

- Updated dependencies [[`b52a62f`](https://github.com/marko-js/marko/commit/b52a62f3ae5d07bee23685289aec169476820f69)]:
  - @marko/compiler@5.39.38

## 6.0.77

### Patch Changes

- [#2851](https://github.com/marko-js/marko/pull/2851) [`44fbf8d`](https://github.com/marko-js/marko/commit/44fbf8dd2672d3a39e511ee4f647b9e591943616) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix hoisted element reference variable name in production builds.

## 6.0.76

### Patch Changes

- [#2848](https://github.com/marko-js/marko/pull/2848) [`cab5759`](https://github.com/marko-js/marko/commit/cab575925dcc08ca079999cceed3a3dac23a0173) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Prevent compile-time infinite loop

## 6.0.75

### Patch Changes

- [#2847](https://github.com/marko-js/marko/pull/2847) [`a19530c`](https://github.com/marko-js/marko/commit/a19530c833a992b19cea27afb2a3c27395276c60) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix uncontrolled textarea and select values.

- [#2845](https://github.com/marko-js/marko/pull/2845) [`75fd29f`](https://github.com/marko-js/marko/commit/75fd29f469d015f1402a6c5a5e038d7c2db8bfca) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix deleting unserializable references in serializer.

## 6.0.74

### Patch Changes

- [#2843](https://github.com/marko-js/marko/pull/2843) [`4319ad0`](https://github.com/marko-js/marko/commit/4319ad08b2b2ebc36eb2e491e96da99e9b2d79de) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize branch index for inert if tags to ensure closures update properly.

## 6.0.73

### Patch Changes

- [#2836](https://github.com/marko-js/marko/pull/2836) [`c4081bd`](https://github.com/marko-js/marko/commit/c4081bd96c627a09ca00b2b89dc4c9f3d77187a6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid unhandled promise rejections when serializing promises.

- [#2839](https://github.com/marko-js/marko/pull/2839) [`f8b5c2a`](https://github.com/marko-js/marko/commit/f8b5c2af29a72592c98dbeb3e409efaab2b6e319) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with closures within a try being over serialized.

## 6.0.72

### Patch Changes

- [#2837](https://github.com/marko-js/marko/pull/2837) [`ddac960`](https://github.com/marko-js/marko/commit/ddac960439f6e5f0d3f6c780b00bcbce11eb55d7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue updating closures to a stateless if.

## 6.0.71

### Patch Changes

- [#2834](https://github.com/marko-js/marko/pull/2834) [`5c9a37f`](https://github.com/marko-js/marko/commit/5c9a37fa17c6a2f5f771c919b8415e4dfb25fca4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue striping type specifiers in imports.

- Updated dependencies [[`5c9a37f`](https://github.com/marko-js/marko/commit/5c9a37fa17c6a2f5f771c919b8415e4dfb25fca4)]:
  - @marko/compiler@5.39.37

## 6.0.70

### Patch Changes

- [#2830](https://github.com/marko-js/marko/pull/2830) [`9a688af`](https://github.com/marko-js/marko/commit/9a688af3c92a73ae7492cdaa4b9ff1e0b2f9127e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with static/server/client statements with type imports not properly being stripped.

- [#2832](https://github.com/marko-js/marko/pull/2832) [`80bf906`](https://github.com/marko-js/marko/commit/80bf906e9903f8bf6c94935acad7c2a29df7844e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with having multiple binds.

- Updated dependencies [[`9a688af`](https://github.com/marko-js/marko/commit/9a688af3c92a73ae7492cdaa4b9ff1e0b2f9127e)]:
  - @marko/compiler@5.39.36

## 6.0.69

### Patch Changes

- [#2827](https://github.com/marko-js/marko/pull/2827) [`f3daa1d`](https://github.com/marko-js/marko/commit/f3daa1da10036c1e76456a5498266be65328444b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix style tag var hoisting in ssr

## 6.0.68

### Patch Changes

- [#2825](https://github.com/marko-js/marko/pull/2825) [`553acf0`](https://github.com/marko-js/marko/commit/553acf08ed85ae01625d04b6d52efd2a7eea0bf7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with single inert control flow nested under an element that needs to be visited.

- [#2825](https://github.com/marko-js/marko/pull/2825) [`b828f48`](https://github.com/marko-js/marko/commit/b828f4889b3b30f864c452789e06741392ddc535) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with tag variable assignments in expression statements sometimes outputting invalid code.

## 6.0.67

### Patch Changes

- [#2822](https://github.com/marko-js/marko/pull/2822) [`8449deb`](https://github.com/marko-js/marko/commit/8449debbef1c32fd1ffbb2dfe15929f0a1868652) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add for until tag

- [#2823](https://github.com/marko-js/marko/pull/2823) [`58c2165`](https://github.com/marko-js/marko/commit/58c21653aa0a1d6e1db208c36a1a584b44ba2ff0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure type stripping runs before transform phase in compiler.

- Updated dependencies [[`58c2165`](https://github.com/marko-js/marko/commit/58c21653aa0a1d6e1db208c36a1a584b44ba2ff0)]:
  - @marko/compiler@5.39.35

## 6.0.66

### Patch Changes

- [#2820](https://github.com/marko-js/marko/pull/2820) [`f39c6da`](https://github.com/marko-js/marko/commit/f39c6da21ff8476130890e5482242acd2096e54a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tags/class interop across async.

## 6.0.65

### Patch Changes

- [#2818](https://github.com/marko-js/marko/pull/2818) [`41c58d2`](https://github.com/marko-js/marko/commit/41c58d24bbbde24d0392ad315c6008193e8fd9d3) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update <id> and <let> tag types

- [#2817](https://github.com/marko-js/marko/pull/2817) [`e70f0c6`](https://github.com/marko-js/marko/commit/e70f0c69e5e42e5b29a61cbce2134ee27ca16b35) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Update error messages to markojs.com

## 6.0.64

### Patch Changes

- [#2813](https://github.com/marko-js/marko/pull/2813) [`65b6dde`](https://github.com/marko-js/marko/commit/65b6dde559f50afac6e285bd598ed49b015485f4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve class/tags api interop.

## 6.0.63

### Patch Changes

- [#2810](https://github.com/marko-js/marko/pull/2810) [`2e24f2d`](https://github.com/marko-js/marko/commit/2e24f2d938e27c6bf11856b90a4016ac68ef89b0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid compile error with empty script tag.

## 6.0.62

### Patch Changes

- [#2808](https://github.com/marko-js/marko/pull/2808) [`a12d927`](https://github.com/marko-js/marko/commit/a12d927058067aab3bc7917010956293e2862e44) Thanks [@rturnq](https://github.com/rturnq)! - Improve resume walks to be easier to follow and more correct

## 6.0.61

### Patch Changes

- [#2807](https://github.com/marko-js/marko/pull/2807) [`7ddccab`](https://github.com/marko-js/marko/commit/7ddccabf97951c68d5d836414384a9571374f6ef) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix text placeholders

- [#2803](https://github.com/marko-js/marko/pull/2803) [`81ec94e`](https://github.com/marko-js/marko/commit/81ec94eea973abc93584534f253b9fbd43df14f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure binding resolution does not leak across files.

- [#2806](https://github.com/marko-js/marko/pull/2806) [`61ffaf5`](https://github.com/marko-js/marko/commit/61ffaf55d7ac056e9c263a14ceb62f3530d87ce7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rename all exposed runtime apis to be snake case for easier reading.

## 6.0.60

### Patch Changes

- [#2801](https://github.com/marko-js/marko/pull/2801) [`eef940f`](https://github.com/marko-js/marko/commit/eef940f805548b3f1f96d544e0905638ac02af31) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with closure signals not being written due to incorrect binding sort order.

## 6.0.59

### Patch Changes

- [#2795](https://github.com/marko-js/marko/pull/2795) [`22028ab`](https://github.com/marko-js/marko/commit/22028ab95f4aa24a668a3021e4647c8524e2a97a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Allow override value for <id> tag

## 6.0.58

### Patch Changes

- [#2797](https://github.com/marko-js/marko/pull/2797) [`803b187`](https://github.com/marko-js/marko/commit/803b187049fdb3e001f6ab0f2ffac26fb56c5428) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with injected change handlers from object patterns.

- [#2797](https://github.com/marko-js/marko/pull/2797) [`803b187`](https://github.com/marko-js/marko/commit/803b187049fdb3e001f6ab0f2ffac26fb56c5428) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with implicit change handlers on input being treated as a derived instead of input.

- [#2796](https://github.com/marko-js/marko/pull/2796) [`9e5a532`](https://github.com/marko-js/marko/commit/9e5a53259eec7bfd5139a0ac4fb8587be08c4470) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add links to the docs in error messages

## 6.0.57

### Patch Changes

- [#2793](https://github.com/marko-js/marko/pull/2793) [`663c3b1`](https://github.com/marko-js/marko/commit/663c3b14c7f8be6d8805adf3cd90fdd6511fab20) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with mutating tag variables within an intersection.

- [#2793](https://github.com/marko-js/marko/pull/2793) [`d7271e7`](https://github.com/marko-js/marko/commit/d7271e7198008f3181c971e5f99c927e1296ef8d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor function registration, ensure functions passed as return value are registered.

## 6.0.56

### Patch Changes

- [#2789](https://github.com/marko-js/marko/pull/2789) [`5446f78`](https://github.com/marko-js/marko/commit/5446f784c6f40dc128427933ee011aea2778dace) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce function registrations.

## 6.0.55

### Patch Changes

- [#2786](https://github.com/marko-js/marko/pull/2786) [`df07bb6`](https://github.com/marko-js/marko/commit/df07bb6ec8928bec35de4711cd57ed4cfd038581) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure tags api runtime compat always walks after running class api init code.

## 6.0.54

### Patch Changes

- [#2784](https://github.com/marko-js/marko/pull/2784) [`bbde0e8`](https://github.com/marko-js/marko/commit/bbde0e8415931c3fbb5432007dda196dfd5a9e3d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with compat layer scope serialized async.

- [#2784](https://github.com/marko-js/marko/pull/2784) [`bbde0e8`](https://github.com/marko-js/marko/commit/bbde0e8415931c3fbb5432007dda196dfd5a9e3d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure interop class/tags init happens after all modules load.

## 6.0.53

### Patch Changes

- [#2781](https://github.com/marko-js/marko/pull/2781) [`0265d6b`](https://github.com/marko-js/marko/commit/0265d6b67e7020447dc236f8aa682a39ae450914) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix walk strings when interopolating child walks, and optimized for simple dynamic tags

- [#2783](https://github.com/marko-js/marko/pull/2783) [`506539c`](https://github.com/marko-js/marko/commit/506539cbb17ca1cc01fb52f387a5f572c6daf0da) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve class/tags interop serialization orchestration and flushing.

## 6.0.52

### Patch Changes

- [#2779](https://github.com/marko-js/marko/pull/2779) [`157fbf5`](https://github.com/marko-js/marko/commit/157fbf58a1587dbd6ae02913a1212647dae3c78b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing closures when it is known the section will not serialize.

- [#2779](https://github.com/marko-js/marko/pull/2779) [`f388228`](https://github.com/marko-js/marko/commit/f388228adea301e8d115d862a889de2492fba4ea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Misc tags api compat improvements.

## 6.0.51

### Patch Changes

- [#2777](https://github.com/marko-js/marko/pull/2777) [`e8856c8`](https://github.com/marko-js/marko/commit/e8856c820990c0d441279503fdf4b709e3894f1a) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Improve dynamic tag content

## 6.0.50

### Patch Changes

- [#2771](https://github.com/marko-js/marko/pull/2771) [`ff7a879`](https://github.com/marko-js/marko/commit/ff7a87935eef0f7f2bc52c8c483c049a2f38f144) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure deserialized functions always called after normal assignments in the serializer.

## 6.0.49

### Patch Changes

- [#2769](https://github.com/marko-js/marko/pull/2769) [`7680160`](https://github.com/marko-js/marko/commit/76801609170a92baca0fe800ba273238abd3893e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Runtime types improvements. Add CI validation to runtime types files.

- [#2769](https://github.com/marko-js/marko/pull/2769) [`f139907`](https://github.com/marko-js/marko/commit/f1399079f977742ecf438ecef1a3227f6900d6bb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Special case meta tags content attribute to not be processed as body content.

## 6.0.48

### Patch Changes

- [#2766](https://github.com/marko-js/marko/pull/2766) [`9c66e30`](https://github.com/marko-js/marko/commit/9c66e30094c2628503c302b4e5e54c98f04818df) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix invalid compat import for prod builds.

- [#2766](https://github.com/marko-js/marko/pull/2766) [`6027c1e`](https://github.com/marko-js/marko/commit/6027c1e9817879b7d08931f7cefa45d10719df39) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Tags api compat runtime fixes.

- [#2766](https://github.com/marko-js/marko/pull/2766) [`0dd9c7c`](https://github.com/marko-js/marko/commit/0dd9c7c50ae7f1a2a6b6b1802abdd46297264a89) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add error messages when providing an invalid renderId or runtimeId.

## 6.0.47

### Patch Changes

- [#2763](https://github.com/marko-js/marko/pull/2763) [`b7776cf`](https://github.com/marko-js/marko/commit/b7776cf76231a5cb1110ae779f91a75b0b9a9be7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure runtime id is provided through init.

## 6.0.46

### Patch Changes

- [#2760](https://github.com/marko-js/marko/pull/2760) [`6777f59`](https://github.com/marko-js/marko/commit/6777f59b3babe84bea5b3f157f6ccd04853b511f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix tags api types.

## 6.0.45

### Patch Changes

- [#2758](https://github.com/marko-js/marko/pull/2758) [`5abf496`](https://github.com/marko-js/marko/commit/5abf496c6ce9cc5d2d0ade3e92015a14c51ba9b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix tags api types folder regression.

## 6.0.44

### Patch Changes

- [#2756](https://github.com/marko-js/marko/pull/2756) [`46f1f90`](https://github.com/marko-js/marko/commit/46f1f9075043754aadec1175db5885f72c84e016) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tags api compat.

- Updated dependencies [[`46f1f90`](https://github.com/marko-js/marko/commit/46f1f9075043754aadec1175db5885f72c84e016)]:
  - @marko/compiler@5.39.33

## 6.0.43

### Patch Changes

- [#2753](https://github.com/marko-js/marko/pull/2753) [`9ba0cab`](https://github.com/marko-js/marko/commit/9ba0cab6474e7cd483b93992be5b8b5e7c8df0aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update package dependencies.

- [#2753](https://github.com/marko-js/marko/pull/2753) [`9ba0cab`](https://github.com/marko-js/marko/commit/9ba0cab6474e7cd483b93992be5b8b5e7c8df0aa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve source location information for static statements.

- Updated dependencies [[`9ba0cab`](https://github.com/marko-js/marko/commit/9ba0cab6474e7cd483b93992be5b8b5e7c8df0aa)]:
  - @marko/compiler@5.39.32

## 6.0.42

### Patch Changes

- [#2752](https://github.com/marko-js/marko/pull/2752) [`6a75d80`](https://github.com/marko-js/marko/commit/6a75d80655601e5dadfa4972455bea7d3b4aa28b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Treat optional call expressions as call expressions during analysis.

- [#2752](https://github.com/marko-js/marko/pull/2752) [`cc069bc`](https://github.com/marko-js/marko/commit/cc069bcbd169b8d0a7dc9a81f559db1c2536cbf5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with "0" being stripped from function calls by normalizer in cases with a literal 0.

- Updated dependencies [[`9e0684f`](https://github.com/marko-js/marko/commit/9e0684f1171d7ab8364be719c4cf5b62df78126c)]:
  - @marko/compiler@5.39.31

## 6.0.41

### Patch Changes

- [#2745](https://github.com/marko-js/marko/pull/2745) [`742fca5`](https://github.com/marko-js/marko/commit/742fca55e359d3635d87d7b7d61aab4c83673f12) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow reading proposed tag variable value after writing.

- [#2746](https://github.com/marko-js/marko/pull/2746) [`064f068`](https://github.com/marko-js/marko/commit/064f068fdb0e16f5dc2534dce5f5edb706a71df5) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Allow `content` attribute in native tags

## 6.0.40

### Patch Changes

- [#2741](https://github.com/marko-js/marko/pull/2741) [`023768a`](https://github.com/marko-js/marko/commit/023768a87452b9983de92d29576a7372febb8585) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect walks string generated when static placeholder text used with adjacent text node.

## 6.0.39

### Patch Changes

- [#2739](https://github.com/marko-js/marko/pull/2739) [`ecfafff`](https://github.com/marko-js/marko/commit/ecfafff13b73062afb056798ba61605ef52d410c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Loosen return tag types.

## 6.0.38

### Patch Changes

- [#2737](https://github.com/marko-js/marko/pull/2737) [`234d6f4`](https://github.com/marko-js/marko/commit/234d6f41be611f11a03a4e6361f7878408168868) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix types for return of mounted templates.

## 6.0.37

### Patch Changes

- [#2734](https://github.com/marko-js/marko/pull/2734) [`b6ba333`](https://github.com/marko-js/marko/commit/b6ba333ee289ff27a549d1a2ea60b06338cb7ef5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade all deps. Fix support for [discard binding proposal](https://github.com/tc39/proposal-discard-binding).

- Updated dependencies [[`b6ba333`](https://github.com/marko-js/marko/commit/b6ba333ee289ff27a549d1a2ea60b06338cb7ef5)]:
  - @marko/compiler@5.39.29

## 6.0.36

### Patch Changes

- [#2732](https://github.com/marko-js/marko/pull/2732) [`74332ef`](https://github.com/marko-js/marko/commit/74332ef7fedb1f49a39ef884f7421c45749330c9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue reading trying to get the root function from a exported function.

## 6.0.35

### Patch Changes

- [#2730](https://github.com/marko-js/marko/pull/2730) [`7c00601`](https://github.com/marko-js/marko/commit/7c00601356d3b41d0aa083688f90484c7e692a4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with multi level rest destructuring tag vars.

## 6.0.34

### Patch Changes

- [#2728](https://github.com/marko-js/marko/pull/2728) [`7dd3fda`](https://github.com/marko-js/marko/commit/7dd3fda1349d2e557997f060b85738f8670d760f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix support for rest patterns in tag variables not creating a new object.

## 6.0.33

### Patch Changes

- [#2726](https://github.com/marko-js/marko/pull/2726) [`79cfb0f`](https://github.com/marko-js/marko/commit/79cfb0fbd1e093434cc1d74493a8cb755f5eef83) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix support for assigning to tag variables from a destructure.

## 6.0.32

### Patch Changes

- [#2724](https://github.com/marko-js/marko/pull/2724) [`54c8d2b`](https://github.com/marko-js/marko/commit/54c8d2bb5613e6496372e8be1842f8ffad0b9acf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where intersections were being added to an alias rather than the source binding.

- [#2723](https://github.com/marko-js/marko/pull/2723) [`67562dc`](https://github.com/marko-js/marko/commit/67562dc3e63491d90f9168550f33a441e8ddafd0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose programatic api for reading and writing to a manually mounted template (eg for use in testing).

## 6.0.31

### Patch Changes

- [#2719](https://github.com/marko-js/marko/pull/2719) [`0c65dc4`](https://github.com/marko-js/marko/commit/0c65dc40f85757c40de0a68977c64c6cfc339b2e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where custom tags were incorrectly outputting tag variables as a const in ssr.

## 6.0.30

### Patch Changes

- [#2717](https://github.com/marko-js/marko/pull/2717) [`3519383`](https://github.com/marko-js/marko/commit/3519383a66d2459154e36b9f9abca4d7333d2145) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where lifecycle tag binding was pruned due to having no tracked references.

## 6.0.29

### Patch Changes

- [#2715](https://github.com/marko-js/marko/pull/2715) [`e60a20f`](https://github.com/marko-js/marko/commit/e60a20f7e2dcbdb2dcfa45bc15f2901ffd0443c7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove script tag definition that caused a conflict when in interop mode.

- [#2715](https://github.com/marko-js/marko/pull/2715) [`dc178ce`](https://github.com/marko-js/marko/commit/dc178ced9f75aac923f3c5b043aa40d62e8d0f4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move translator loading logic back into shared utility. Moving this out caused a regression for tools that call `getRuntimeEntryFiles` or `taglib.buildLookup` directly.

- Updated dependencies [[`e60a20f`](https://github.com/marko-js/marko/commit/e60a20f7e2dcbdb2dcfa45bc15f2901ffd0443c7), [`dc178ce`](https://github.com/marko-js/marko/commit/dc178ced9f75aac923f3c5b043aa40d62e8d0f4d)]:
  - @marko/compiler@5.39.28

## 6.0.28

### Patch Changes

- [#2713](https://github.com/marko-js/marko/pull/2713) [`2d11230`](https://github.com/marko-js/marko/commit/2d11230f012397681f63071ea9b33b246b45f9ad) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using "util" module to improve browser compat of compiler.

- Updated dependencies [[`2d11230`](https://github.com/marko-js/marko/commit/2d11230f012397681f63071ea9b33b246b45f9ad)]:
  - @marko/compiler@5.39.27

## 6.0.27

### Patch Changes

- [#2711](https://github.com/marko-js/marko/pull/2711) [`791cbb8`](https://github.com/marko-js/marko/commit/791cbb80dfc329610fc42b26bdf3649087f445b2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix rendering the body tag in the interop translator with the tags api.

## 6.0.26

### Patch Changes

- [#2707](https://github.com/marko-js/marko/pull/2707) [`89d0196`](https://github.com/marko-js/marko/commit/89d019678ecfb004af9b5892482d6af9d6178c4d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix false positive interop checks.

- Updated dependencies [[`89d0196`](https://github.com/marko-js/marko/commit/89d019678ecfb004af9b5892482d6af9d6178c4d)]:
  - @marko/compiler@5.39.26

## 6.0.25

### Patch Changes

- [#2705](https://github.com/marko-js/marko/pull/2705) [`75eaa9d`](https://github.com/marko-js/marko/commit/75eaa9d833f6711b5b60757ef02ca987fc310b01) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using process api in compiler to make it easier to load in environments without it.

- Updated dependencies [[`75eaa9d`](https://github.com/marko-js/marko/commit/75eaa9d833f6711b5b60757ef02ca987fc310b01)]:
  - @marko/compiler@5.39.25

## 6.0.24

### Patch Changes

- [#2703](https://github.com/marko-js/marko/pull/2703) [`f67361b`](https://github.com/marko-js/marko/commit/f67361bc52191c9092833438868f09bb583252e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Load interop translator by default if installed.

- Updated dependencies [[`f67361b`](https://github.com/marko-js/marko/commit/f67361bc52191c9092833438868f09bb583252e1)]:
  - @marko/compiler@5.39.24

## 6.0.23

### Patch Changes

- [#2701](https://github.com/marko-js/marko/pull/2701) [`8f68b6e`](https://github.com/marko-js/marko/commit/8f68b6efc960a3e59f59cbb49c549a248a03a79f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix regression where explicitly passing in `undefined` for translator was not loading the default translator.

- Updated dependencies [[`8f68b6e`](https://github.com/marko-js/marko/commit/8f68b6efc960a3e59f59cbb49c549a248a03a79f)]:
  - @marko/compiler@5.39.23

## 6.0.22

### Patch Changes

- [#2699](https://github.com/marko-js/marko/pull/2699) [`dc3ee34`](https://github.com/marko-js/marko/commit/dc3ee348e9b95c12bf74d4212a82756d7ad90a18) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid node:crypto - use custom hash algo for component ids.

- Updated dependencies [[`dc3ee34`](https://github.com/marko-js/marko/commit/dc3ee348e9b95c12bf74d4212a82756d7ad90a18)]:
  - @marko/compiler@5.39.22

## 6.0.21

### Patch Changes

- [#2693](https://github.com/marko-js/marko/pull/2693) [`9f99426`](https://github.com/marko-js/marko/commit/9f99426bf6389d7eebe28a70dcc81405772fda5a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Prefer namespace imports for inline css modules.

- [#2696](https://github.com/marko-js/marko/pull/2696) [`eefa829`](https://github.com/marko-js/marko/commit/eefa829038b5bdd6edbbf95cef61e152e91ca9ec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve internal module loading api. Ensure all taglib requires happen relative to project dir.

- [#2692](https://github.com/marko-js/marko/pull/2692) [`c97be4e`](https://github.com/marko-js/marko/commit/c97be4e1476266ee4f4b43533e2a39f47b8ed710) Thanks [@paperclover](https://github.com/paperclover)! - Ensure errors are rethrown when rendering sync in SSR via `.toString`

- Updated dependencies [[`eefa829`](https://github.com/marko-js/marko/commit/eefa829038b5bdd6edbbf95cef61e152e91ca9ec)]:
  - @marko/compiler@5.39.21

## 6.0.20

### Patch Changes

- [#2691](https://github.com/marko-js/marko/pull/2691) [`0758ae7`](https://github.com/marko-js/marko/commit/0758ae72e3a3da9fdf1dca37001aa6e8479655f9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where scriptlets with comments were being printed without brackets when printing the marko ast.

- [#2689](https://github.com/marko-js/marko/pull/2689) [`7185a53`](https://github.com/marko-js/marko/commit/7185a537b45c848706f091c3301f831e9da16589) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Lazily create scopes for effects that run without referencing anything from scope (scope not serialized).

- Updated dependencies [[`0758ae7`](https://github.com/marko-js/marko/commit/0758ae72e3a3da9fdf1dca37001aa6e8479655f9)]:
  - @marko/compiler@5.39.20

## 6.0.19

### Patch Changes

- [#2687](https://github.com/marko-js/marko/pull/2687) [`219eae8`](https://github.com/marko-js/marko/commit/219eae83665709ae756304adedeed31d2d241c89) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Correct SVG types

## 6.0.18

### Patch Changes

- [#2684](https://github.com/marko-js/marko/pull/2684) [`ef5960b`](https://github.com/marko-js/marko/commit/ef5960bbcca467627eaaaa501e0ce0b23211e590) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Add types for SVG tags

- [#2685](https://github.com/marko-js/marko/pull/2685) [`00828b0`](https://github.com/marko-js/marko/commit/00828b092e2279f0bc48183b4b6eb8c8bda81890) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with html-style and html-script not being resumed when they only contain stateful placeholder content.

## 6.0.17

### Patch Changes

- [#2681](https://github.com/marko-js/marko/pull/2681) [`dffd5ee`](https://github.com/marko-js/marko/commit/dffd5ee981e67a564568852305e41769b8c5e57b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with local binding reference in same scope

## 6.0.16

### Patch Changes

- [#2680](https://github.com/marko-js/marko/pull/2680) [`692c9a2`](https://github.com/marko-js/marko/commit/692c9a25ac73011c7d2b440f2688bb2d24b7d566) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with closures over a for tag param inside attribute tags.

- [#2678](https://github.com/marko-js/marko/pull/2678) [`ddf2b54`](https://github.com/marko-js/marko/commit/ddf2b54ed093eb47f2135cd780a57397f5f477e8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Merge closure setup calls into setup functions.

## 6.0.15

### Patch Changes

- [#2676](https://github.com/marko-js/marko/pull/2676) [`e906fa0`](https://github.com/marko-js/marko/commit/e906fa0945c125519cf4cd1e3d0c27a6c775f27c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where section was missing in translate for a node that was already removed.

## 6.0.14

### Patch Changes

- [#2674](https://github.com/marko-js/marko/pull/2674) [`8c0f463`](https://github.com/marko-js/marko/commit/8c0f46353f8555283e966ce683fe1f07df0d7ef8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with hydrating a closure within a non stateful for loop.

- [#2672](https://github.com/marko-js/marko/pull/2672) [`2da2ca0`](https://github.com/marko-js/marko/commit/2da2ca00770125725e257c667ed4c2a5f379f8d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Inline closures functions when single closure for section.

## 6.0.13

### Patch Changes

- [#2670](https://github.com/marko-js/marko/pull/2670) [`42fff26`](https://github.com/marko-js/marko/commit/42fff26f85d311339835a05233ebf4767f2cd262) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Sort signals by their downstream values and intersections.

## 6.0.12

### Patch Changes

- [#2668](https://github.com/marko-js/marko/pull/2668) [`2bd16d4`](https://github.com/marko-js/marko/commit/2bd16d4fd15092af9ae3e2742444166ca19a2842) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix misc issues with aliases and especially aliases which are within a closure.

## 6.0.11

### Patch Changes

- [#2666](https://github.com/marko-js/marko/pull/2666) [`c5369b2`](https://github.com/marko-js/marko/commit/c5369b24dc2850fe6e4f4bdc7c5dcdccd169c886) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor resume branch logic to be better treeshaken with esbuild.

## 6.0.10

### Patch Changes

- [#2664](https://github.com/marko-js/marko/pull/2664) [`5f6d9b4`](https://github.com/marko-js/marko/commit/5f6d9b481d80218bdc143e2b2905b0391ec7da9f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Prefer node markers for stateless control flow.

## 6.0.9

### Patch Changes

- [#2663](https://github.com/marko-js/marko/pull/2663) [`b56bb18`](https://github.com/marko-js/marko/commit/b56bb18c3aaee1951f83658773354c584593d72a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow branch resume logic to be better treeshaken.

- [#2661](https://github.com/marko-js/marko/pull/2661) [`d4969a2`](https://github.com/marko-js/marko/commit/d4969a29b9fffcd73b2e1a159ac8b9a7a1557558) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor serialize reasons to keep track of all source states.

- [#2663](https://github.com/marko-js/marko/pull/2663) [`3e74c2f`](https://github.com/marko-js/marko/commit/3e74c2fec0a6a3ac6a2225ce54f40f288bbb96af) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add debug comments to serialize reasons.

## 6.0.8

### Patch Changes

- [#2660](https://github.com/marko-js/marko/pull/2660) [`033ca6c`](https://github.com/marko-js/marko/commit/033ca6cb05b3c8d692dc507626d9ca54fabce64b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with class/style attributes that have a mix of dynamic and static properties/items.

- [#2660](https://github.com/marko-js/marko/pull/2660) [`bf6a0a2`](https://github.com/marko-js/marko/commit/bf6a0a2dc8fcbd2befe067f47a57c8a9978d6d7d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove automatic appending of `px` to (some) style properties when an number was passed as the value.

- [#2658](https://github.com/marko-js/marko/pull/2658) [`21049fa`](https://github.com/marko-js/marko/commit/21049fa6107de68a636e4d6567167e7c22cc0247) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with static html-script and html-style.

## 6.0.7

### Patch Changes

- [#2656](https://github.com/marko-js/marko/pull/2656) [`9fd1eb4`](https://github.com/marko-js/marko/commit/9fd1eb4840d757e883b761d478f743499368fa7b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where lastEffect was not being cleared.

- [#2656](https://github.com/marko-js/marko/pull/2656) [`cc140c2`](https://github.com/marko-js/marko/commit/cc140c21611b7fa006cc2ffa8b6d01d6aacfd3e1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serialize markers for await tags when static.

## 6.0.6

### Patch Changes

- [#2654](https://github.com/marko-js/marko/pull/2654) [`42b380f`](https://github.com/marko-js/marko/commit/42b380f6bdcf6eab8deb22f254772ee43e3c91ea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using "this" in inline resume code to reduce inline code and bundle size.

## 6.0.5

### Patch Changes

- [#2653](https://github.com/marko-js/marko/pull/2653) [`ad4998b`](https://github.com/marko-js/marko/commit/ad4998b1e62c5ae328ddb0d65f835ff02bee3864) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize bundled size of resume runtime.

- [#2652](https://github.com/marko-js/marko/pull/2652) [`83c44e4`](https://github.com/marko-js/marko/commit/83c44e4220c3490ef4b8a62e2feb84fdb4d0ba01) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Micro optimize scheduler bundle size.

- [#2650](https://github.com/marko-js/marko/pull/2650) [`b8ddadb`](https://github.com/marko-js/marko/commit/b8ddadbe411209e972cc4ef61dd45391f309bb17) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize statically known values for delimited attr helpers (class/style) for client side rendering.

## 6.0.4

### Patch Changes

- [#2648](https://github.com/marko-js/marko/pull/2648) [`73399fe`](https://github.com/marko-js/marko/commit/73399fefe3478140b7a4feec437ed739ae306201) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize to avoid for/if branch markers in some cases.

- [#2648](https://github.com/marko-js/marko/pull/2648) [`cdf24a3`](https://github.com/marko-js/marko/commit/cdf24a3d0eee7718be0b176dea1c1434f3bd49ac) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Isolate branch serialization reasons from the branch itself.

- [#2648](https://github.com/marko-js/marko/pull/2648) [`4cfdcb5`](https://github.com/marko-js/marko/commit/4cfdcb5ccaab5a15117cfff4c4d1ba09aecd7cc0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix marker serialization for if and dynamic tag in some optimized cases.

- [#2648](https://github.com/marko-js/marko/pull/2648) [`3b883d4`](https://github.com/marko-js/marko/commit/3b883d4d9729e5b13bb0e8d19850c087d0e8245f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where tags added from the translator were given lower priority than tags added by the core compiler.

- Updated dependencies [[`3b883d4`](https://github.com/marko-js/marko/commit/3b883d4d9729e5b13bb0e8d19850c087d0e8245f)]:
  - @marko/compiler@5.39.19

## 6.0.3

### Patch Changes

- [#2647](https://github.com/marko-js/marko/pull/2647) [`b355d52`](https://github.com/marko-js/marko/commit/b355d52f26869b13faec1fa266240234ce5cd101) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix for loop marker serialization when marker has more serialize reasons than the branch.

- [#2645](https://github.com/marko-js/marko/pull/2645) [`eec34f2`](https://github.com/marko-js/marko/commit/eec34f2d889ff540718660c1daa7e93dbf321659) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize duplicate adjacent effect calls to reuse the effect id.

## 6.0.2

### Patch Changes

- [#2643](https://github.com/marko-js/marko/pull/2643) [`2872b44`](https://github.com/marko-js/marko/commit/2872b44bf5fdd39ec70dc65c9e29abddbaefd63b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Move owner and closure serialization tracking to analyze phase.

## 6.0.1

### Patch Changes

- [#2641](https://github.com/marko-js/marko/pull/2641) [`55f0e5b`](https://github.com/marko-js/marko/commit/55f0e5b3f1cc414626dbf4947956b14b8aae34ae) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing markers for stateless define tag instances.

- [#2641](https://github.com/marko-js/marko/pull/2641) [`6a09e6e`](https://github.com/marko-js/marko/commit/6a09e6ee4a32b56131843fad7a28442e7fc25aff) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix race condition when runtime loads before initial flush.
  Refactor inline runtime to be slightly smaller.

## 6.0.0

### Major Changes

- [#2640](https://github.com/marko-js/marko/pull/2640) [`5346eb9`](https://github.com/marko-js/marko/commit/5346eb92884e91a410de8e77f557c33861da89b0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Release Tags API as 6.0.0.

### Patch Changes

- [#2638](https://github.com/marko-js/marko/pull/2638) [`8386d6e`](https://github.com/marko-js/marko/commit/8386d6edfb63c0b33ab1a44e00049a7b0ae57f15) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid id tag variable seen as stateful.

## 0.3.86

### Patch Changes

- [#2636](https://github.com/marko-js/marko/pull/2636) [`ff1776f`](https://github.com/marko-js/marko/commit/ff1776f4ac97771da6a254620a0f95d6b2c8d3e9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add better nullable check to node evaluation.

- [#2636](https://github.com/marko-js/marko/pull/2636) [`04a9267`](https://github.com/marko-js/marko/commit/04a9267a6fc865da0f083e19116198e4a675b2b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce serialized data and markers by providing input based serialize reasons from parent to child and guarding in the child.

- [#2636](https://github.com/marko-js/marko/pull/2636) [`04a9267`](https://github.com/marko-js/marko/commit/04a9267a6fc865da0f083e19116198e4a675b2b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Analyze return tag values from child templates to determine if they are stateful.

- Updated dependencies [[`dc748b4`](https://github.com/marko-js/marko/commit/dc748b4932c1db3f556d4fc898ab47911828b6b6)]:
  - @marko/compiler@5.39.18

## 0.3.85

### Patch Changes

- [#2634](https://github.com/marko-js/marko/pull/2634) [`fa702ed`](https://github.com/marko-js/marko/commit/fa702ed89878bcb96add7011f98e972130fa9292) Thanks [@rturnq](https://github.com/rturnq)! - Prevents error when readable stream is cancelled externally

## 0.3.84

### Patch Changes

- [#2632](https://github.com/marko-js/marko/pull/2632) [`e722c2b`](https://github.com/marko-js/marko/commit/e722c2bde4c6ab5c75cb25cf0240b2420832af12) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve capturing of serialize reasons.

## 0.3.83

### Patch Changes

- [#2631](https://github.com/marko-js/marko/pull/2631) [`588a8a6`](https://github.com/marko-js/marko/commit/588a8a6e0a9ebcf9f20791e54cf386974e30c78d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Switch generated UIDs to start with `# @marko/runtime-tags to avoid conflicts with babels generated UIDs.

- [#2629](https://github.com/marko-js/marko/pull/2629) [`a0ff17e`](https://github.com/marko-js/marko/commit/a0ff17e3776a0da5fb6b325c7a0e56b89db7f04b) Thanks [@rturnq](https://github.com/rturnq)! - Fix dynamic tag end marker writen to wrong chunk

## 0.3.82

### Patch Changes

- [#2627](https://github.com/marko-js/marko/pull/2627) [`9cba851`](https://github.com/marko-js/marko/commit/9cba851a4b58704a10fdfcad749d79e85be833db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure when tag arguments are used for a dynamic tag with a single argument that it does not become treated the same as normal input. The normal input runtime will add the `content` as well as default to an empty object which was breaking some usages of tag arguments.

- [#2627](https://github.com/marko-js/marko/pull/2627) [`540bbf6`](https://github.com/marko-js/marko/commit/540bbf648415bedbcf046467964dbe95cbb6a5c5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where a single dynamic child was being marked as a single node.

## 0.3.81

### Patch Changes

- [#2625](https://github.com/marko-js/marko/pull/2625) [`88a05bc`](https://github.com/marko-js/marko/commit/88a05bc093f5491a77b9d08950ed5ff2f0390df3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix race condition with client side await tag.

- [#2625](https://github.com/marko-js/marko/pull/2625) [`88a05bc`](https://github.com/marko-js/marko/commit/88a05bc093f5491a77b9d08950ed5ff2f0390df3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where branches created in a detached await tag would be given the incorrect namespace.

## 0.3.80

### Patch Changes

- [#2623](https://github.com/marko-js/marko/pull/2623) [`525345f`](https://github.com/marko-js/marko/commit/525345f4f71c53c00d7779a4c5d95fceaec3d33b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor getFile and getProgram handling to avoid circular references between babel-utils and babel-plugin code.

- Updated dependencies [[`525345f`](https://github.com/marko-js/marko/commit/525345f4f71c53c00d7779a4c5d95fceaec3d33b)]:
  - @marko/compiler@5.39.17

## 0.3.79

### Patch Changes

- [#2621](https://github.com/marko-js/marko/pull/2621) [`aad5a8d`](https://github.com/marko-js/marko/commit/aad5a8d9473d0add9093f84bd570af8d47e0a4db) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose getProgram and getFile apis from @marko/compiler/babel-utils. Exposing it directly from the compiler was causing an issue with the website.

- Updated dependencies [[`aad5a8d`](https://github.com/marko-js/marko/commit/aad5a8d9473d0add9093f84bd570af8d47e0a4db)]:
  - @marko/compiler@5.39.16

## 0.3.78

### Patch Changes

- [#2619](https://github.com/marko-js/marko/pull/2619) [`4524bc4`](https://github.com/marko-js/marko/commit/4524bc459817d7d57530f2e900be80c460c98c2c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with controlled input selection ranges.

## 0.3.77

### Patch Changes

- [#2617](https://github.com/marko-js/marko/pull/2617) [`0d3bfeb`](https://github.com/marko-js/marko/commit/0d3bfeb3e3ac9a787fef639d41ed2100833e1791) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Inline callees directly into signal functions when possible.

- [#2617](https://github.com/marko-js/marko/pull/2617) [`e6e6331`](https://github.com/marko-js/marko/commit/e6e633123af679775cc2463cdc936b7524f1a2fc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Switch to custom UID helper.

## 0.3.76

### Patch Changes

- [#2613](https://github.com/marko-js/marko/pull/2613) [`ac64e18`](https://github.com/marko-js/marko/commit/ac64e18ef6093a57ecd4ae26492c4ac28b2a80b7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with parentNode reference when placeholder is displayed.

## 0.3.75

### Patch Changes

- [#2611](https://github.com/marko-js/marko/pull/2611) [`a8e1392`](https://github.com/marko-js/marko/commit/a8e13925f55d29bdfdf1be7c4802dec3dc829613) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with some visitors not being called for html-\* tags.

## 0.3.74

### Patch Changes

- [#2609](https://github.com/marko-js/marko/pull/2609) [`edbbadd`](https://github.com/marko-js/marko/commit/edbbadde15bd4764a0ada7a80f3446c7fa2e5b1f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with ssr apis being incorrectly marked as pure.

- [#2609](https://github.com/marko-js/marko/pull/2609) [`96b33d9`](https://github.com/marko-js/marko/commit/96b33d97dd2299b61a782bdbd543287f543feabd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix support for `for await` statements within script tag.

- [#2609](https://github.com/marko-js/marko/pull/2609) [`9fd96ac`](https://github.com/marko-js/marko/commit/9fd96acc81f06c3b4d14daa39406b2ae335b7ff5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure walk/deserialized always called when serializer was flushed.

- [#2609](https://github.com/marko-js/marko/pull/2609) [`9fd96ac`](https://github.com/marko-js/marko/commit/9fd96acc81f06c3b4d14daa39406b2ae335b7ff5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing already consumed iterators.

## 0.3.73

### Patch Changes

- [#2607](https://github.com/marko-js/marko/pull/2607) [`7110193`](https://github.com/marko-js/marko/commit/7110193bffa170a662549265c33996691f17453e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor to use getProgram/getFile api from compiler.

- Updated dependencies [[`7110193`](https://github.com/marko-js/marko/commit/7110193bffa170a662549265c33996691f17453e)]:
  - @marko/compiler@5.39.15

## 0.3.72

### Patch Changes

- [#2604](https://github.com/marko-js/marko/pull/2604) [`3e2ea77`](https://github.com/marko-js/marko/commit/3e2ea77799dc6a7ab37dc0dc503960f48ae2f689) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using push/unshift container which causes unecessary revisits.

- [#2604](https://github.com/marko-js/marko/pull/2604) [`e3d4485`](https://github.com/marko-js/marko/commit/e3d4485ab6eacf1ceb1234a4a2c81aa115ccc3a1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid priting identifiers for value and closure parameters when the value is not referenced.

- [#2606](https://github.com/marko-js/marko/pull/2606) [`bfa2bc1`](https://github.com/marko-js/marko/commit/bfa2bc1dbabd7a3e0e40557d1de64c202b47745e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where placeholder was being re-created across await tag runs.

- [#2604](https://github.com/marko-js/marko/pull/2604) [`70cb96e`](https://github.com/marko-js/marko/commit/70cb96eb8790434014eef368cea62a060522f231) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose better types for working with ssr and csr rendered template results.

- [#2604](https://github.com/marko-js/marko/pull/2604) [`70cb96e`](https://github.com/marko-js/marko/commit/70cb96eb8790434014eef368cea62a060522f231) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure `toReadable` api on rendered ssr templates are text encoded.

## 0.3.71

### Patch Changes

- [#2602](https://github.com/marko-js/marko/pull/2602) [`6a2560a`](https://github.com/marko-js/marko/commit/6a2560a3d921b379f27745f0e1feb0ebb5b3c981) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with render queue not consumed when replacing placeholder/catch.

## 0.3.70

### Patch Changes

- [#2599](https://github.com/marko-js/marko/pull/2599) [`34006df`](https://github.com/marko-js/marko/commit/34006dfc502c30848c2de0aaa3b1276d153612c5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor serializer flushing to be decoupled from writing the rest of the script code.

## 0.3.69

### Patch Changes

- [#2596](https://github.com/marko-js/marko/pull/2596) [`ff59411`](https://github.com/marko-js/marko/commit/ff59411349f03a4a0b7838848eafa2631c8058f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor to move more logic (especially around serialization) into the html runtime.

## 0.3.68

### Patch Changes

- [#2594](https://github.com/marko-js/marko/pull/2594) [`f55c857`](https://github.com/marko-js/marko/commit/f55c857ca8a077e99bee9f659a518b8f82df89ff) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix batched resolved async/try for ssr and resuming placeholders where the comment markers have different parents (due to implicit nodes added by the parser)

## 0.3.67

### Patch Changes

- [#2591](https://github.com/marko-js/marko/pull/2591) [`67103c0`](https://github.com/marko-js/marko/commit/67103c084b98a6ba91de07f24fbe4b765a80e546) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Serialize scopes as arrays and use delta offsets for scope ids.

## 0.3.66

### Patch Changes

- [#2589](https://github.com/marko-js/marko/pull/2589) [`5aad665`](https://github.com/marko-js/marko/commit/5aad6653a3f14d8d15a9ff103e9a38b25a3bd1ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid outputting some unnecessary scope destructures.

- [#2589](https://github.com/marko-js/marko/pull/2589) [`765915a`](https://github.com/marko-js/marko/commit/765915ad423827bcdec6281413c59ecda173a80d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when using with latest version of babel.

- Updated dependencies [[`765915a`](https://github.com/marko-js/marko/commit/765915ad423827bcdec6281413c59ecda173a80d)]:
  - @marko/compiler@5.39.14

## 0.3.65

### Patch Changes

- [#2587](https://github.com/marko-js/marko/pull/2587) [`c217dd2`](https://github.com/marko-js/marko/commit/c217dd2d28a731f2243a4f5715ef1eef16067da9) Thanks [@mlrawlings](https://github.com/mlrawlings)! - resume fixes & perf

## 0.3.64

### Patch Changes

- [#2583](https://github.com/marko-js/marko/pull/2583) [`4c9919f`](https://github.com/marko-js/marko/commit/4c9919f978e7fdd9c2d0d830c5ad3be4ae1e7cb5) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Try effect batching

## 0.3.63

### Patch Changes

- [#2581](https://github.com/marko-js/marko/pull/2581) [`4ea18b8`](https://github.com/marko-js/marko/commit/4ea18b8d4c831cf84cd2c1a458305fbf81085e9b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize serializing FormData objects.

- [#2581](https://github.com/marko-js/marko/pull/2581) [`ec3e55c`](https://github.com/marko-js/marko/commit/ec3e55ca89fb152af0bad6e02943a7eac582f2c8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing sparse arrays.

- [#2581](https://github.com/marko-js/marko/pull/2581) [`0101b39`](https://github.com/marko-js/marko/commit/0101b39a6839b36e8cfc919baa9d139054634831) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize serializing large maps.

## 0.3.62

### Patch Changes

- [#2579](https://github.com/marko-js/marko/pull/2579) [`544ec95`](https://github.com/marko-js/marko/commit/544ec95dac5fa8ccddb8e2e81bfc28ac3756d949) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize AccessorProp ids.

## 0.3.61

### Patch Changes

- [#2577](https://github.com/marko-js/marko/pull/2577) [`33c3979`](https://github.com/marko-js/marko/commit/33c3979dcbdde3b849a4e8af186f52aaaac55e69) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve debug and production Accessor Chars output.

## 0.3.60

### Patch Changes

- [#2573](https://github.com/marko-js/marko/pull/2573) [`1995c96`](https://github.com/marko-js/marko/commit/1995c96c9431339832b0980bfa091abf31b7f650) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Implement client side await tag.
  (NOTE: there are still issues around effect ordering and cleanup)

## 0.3.59

### Patch Changes

- [#2571](https://github.com/marko-js/marko/pull/2571) [`03339a3`](https://github.com/marko-js/marko/commit/03339a350e10428ea311d24310336d6436a86bc8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor resume api to avoid class.

## 0.3.58

### Patch Changes

- [#2569](https://github.com/marko-js/marko/pull/2569) [`dcff748`](https://github.com/marko-js/marko/commit/dcff7484e99791b921a5f4b5ee7064f5404a027a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor and optimize owner serialization in the compiler.

- [#2569](https://github.com/marko-js/marko/pull/2569) [`0e93548`](https://github.com/marko-js/marko/commit/0e93548f67c29007f80a4b946c8a1cbbdfe3893b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use invoked function helper in more places to avoid unnecessary deopts.

## 0.3.57

### Patch Changes

- [#2566](https://github.com/marko-js/marko/pull/2566) [`4a2e2e3`](https://github.com/marko-js/marko/commit/4a2e2e3e997b4b35b813969924ffc65f6e6399b4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where selection range was being applied to incompatible input nodes.

- [#2568](https://github.com/marko-js/marko/pull/2568) [`7ebd673`](https://github.com/marko-js/marko/commit/7ebd673c969b83f24f378dca182b218e8230cfb8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with html-script, html-style and html-comment causing extra placeholder bindings to be registered.

## 0.3.56

### Patch Changes

- [#2564](https://github.com/marko-js/marko/pull/2564) [`cdb925b`](https://github.com/marko-js/marko/commit/cdb925b4dfe637391c219ae26a5ef5e64261ba3c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where ssr compiled let tags were becoming consts and causing syntax errors.

- [#2564](https://github.com/marko-js/marko/pull/2564) [`da0da1a`](https://github.com/marko-js/marko/commit/da0da1a4aa651aeb31f40a038ab4462c2c85f85e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize html-script and html-style to avoid creating body sections.

## 0.3.55

### Patch Changes

- [#2562](https://github.com/marko-js/marko/pull/2562) [`d747ef7`](https://github.com/marko-js/marko/commit/d747ef7397d25b9f55e24e3b0f989460a4a7fb8b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue referencing unbound walker code.

## 0.3.54

### Patch Changes

- [#2560](https://github.com/marko-js/marko/pull/2560) [`d0fda30`](https://github.com/marko-js/marko/commit/d0fda30c6b1819e360b92c3c852dea7ce52a6a1d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where serialized render data was not being properly synchronized with runtime render data.

## 0.3.53

### Patch Changes

- [#2557](https://github.com/marko-js/marko/pull/2557) [`7d6ea47`](https://github.com/marko-js/marko/commit/7d6ea472de8ff14cd88be3c632b55e49d3b65dfb) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Dynamic attrs on trailing tags

## 0.3.52

### Patch Changes

- [#2554](https://github.com/marko-js/marko/pull/2554) [`89e310e`](https://github.com/marko-js/marko/commit/89e310e9a2355e38fc9779ec2006dadbb553c672) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid getters for renderer args and rename to params.

- [#2554](https://github.com/marko-js/marko/pull/2554) [`f352b09`](https://github.com/marko-js/marko/commit/f352b0994629cf67918bb18929202edbe0b708f6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor dynamic closures to avoid registration.

- [#2554](https://github.com/marko-js/marko/pull/2554) [`e19cfdd`](https://github.com/marko-js/marko/commit/e19cfddd48178fc601d67f718072d2dcb1d8c736) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure closures always called after setup.

## 0.3.51

### Patch Changes

- [#2551](https://github.com/marko-js/marko/pull/2551) [`2b1ff5e`](https://github.com/marko-js/marko/commit/2b1ff5ea338a3a76dac821a30aa8f5bcfd291e92) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with args not being queued with setup.

## 0.3.50

### Patch Changes

- [#2549](https://github.com/marko-js/marko/pull/2549) [`7629cba`](https://github.com/marko-js/marko/commit/7629cbae66145873960082ff1e4dcab39ac9163d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix type for script tag.

- [#2549](https://github.com/marko-js/marko/pull/2549) [`7629cba`](https://github.com/marko-js/marko/commit/7629cbae66145873960082ff1e4dcab39ac9163d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Reduce bundle size by inlining (shorter) walks string trimming logic.

- [#2549](https://github.com/marko-js/marko/pull/2549) [`7629cba`](https://github.com/marko-js/marko/commit/7629cbae66145873960082ff1e4dcab39ac9163d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove unecessary tracking of branch depth.

## 0.3.49

### Patch Changes

- [#2547](https://github.com/marko-js/marko/pull/2547) [`1fb32b8`](https://github.com/marko-js/marko/commit/1fb32b89d1b06a97c2b247a0f186f700942c47c3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with for/if telling the parent to avoid serializing a marker when it was necessary.

- [#2547](https://github.com/marko-js/marko/pull/2547) [`ce86dec`](https://github.com/marko-js/marko/commit/ce86dec45c2f3ee2ab8701eec7df6fcd58f559d3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where branches with no render content were not having child scopes initialized properly.

## 0.3.48

### Patch Changes

- [#2545](https://github.com/marko-js/marko/pull/2545) [`be54ab2`](https://github.com/marko-js/marko/commit/be54ab200f664efd7e9351f845d477c6b77e90f5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Deoptimize serializer assignments after 100 assignments to the same reference. This avoids an issue where 1192 assignments in a chain caused a Maximum callstack error in chrome.

## 0.3.47

### Patch Changes

- [#2544](https://github.com/marko-js/marko/pull/2544) [`ff2f413`](https://github.com/marko-js/marko/commit/ff2f413422f297fa4bdbfe32984e28883958db0e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use unique scope id counter per $global instance.

- [#2540](https://github.com/marko-js/marko/pull/2540) [`b05c1f7`](https://github.com/marko-js/marko/commit/b05c1f7f3a1e97f964c7ebff051b7b06e12d02c3) Thanks [@mlrawlings](https://github.com/mlrawlings)! - refactor signals to no longer mark but rely soley on queueing for proper execution order

- [#2544](https://github.com/marko-js/marko/pull/2544) [`08e0d24`](https://github.com/marko-js/marko/commit/08e0d245a604380120de16db9e7806a1ccaf459d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid registering body content when known downstream usage is not serialized.

- [#2534](https://github.com/marko-js/marko/pull/2534) [`cfca41a`](https://github.com/marko-js/marko/commit/cfca41ac8c571d1fecb3b889df5eead1dfe06130) Thanks [@rturnq](https://github.com/rturnq)! - Add support for tag varaible hoisting

- [#2544](https://github.com/marko-js/marko/pull/2544) [`4c87458`](https://github.com/marko-js/marko/commit/4c87458d88bcf80b194234eaed593375f97cd5bf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Minor queue perf improvements.

- [#2544](https://github.com/marko-js/marko/pull/2544) [`53de7a0`](https://github.com/marko-js/marko/commit/53de7a0b1e80a804e4a4348e8bc5fc0bb0c0c02a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid "params" on templates, go straight to providing "input".

- Updated dependencies [[`cfca41a`](https://github.com/marko-js/marko/commit/cfca41ac8c571d1fecb3b889df5eead1dfe06130)]:
  - @marko/compiler@5.39.13

## 0.3.46

### Patch Changes

- [#2537](https://github.com/marko-js/marko/pull/2537) [`c4fd6e7`](https://github.com/marko-js/marko/commit/c4fd6e767036bad962f0471a6460d31bcff44a37) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rename renderer apis to content and create shorthand api for creating registered contents.

- [#2537](https://github.com/marko-js/marko/pull/2537) [`ae24290`](https://github.com/marko-js/marko/commit/ae24290c4c9f9807d70d398e661bb510fb905e09) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Consolidate create branch logic, optimizing code size and creating branches with only side effects and no template code.

## 0.3.45

### Patch Changes

- [#2535](https://github.com/marko-js/marko/pull/2535) [`43522b7`](https://github.com/marko-js/marko/commit/43522b78c3a84090f5f039a7ef2d0935541f81ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid creating intersections for closures which are now handled via the queue.

## 0.3.44

### Patch Changes

- [#2532](https://github.com/marko-js/marko/pull/2532) [`5c8c549`](https://github.com/marko-js/marko/commit/5c8c549a324eedfed800a70b44de35bde3de7899) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Unify CSR dynamic tag runtime to avoid separate calls for attrs vs tagName.

- [#2531](https://github.com/marko-js/marko/pull/2531) [`6065ff2`](https://github.com/marko-js/marko/commit/6065ff2563335f622376bca1dafc94ed6e0b2aa6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure & is escaped for server side attributes to improve consistency with csr.

## 0.3.43

### Patch Changes

- [#2523](https://github.com/marko-js/marko/pull/2523) [`69581ba`](https://github.com/marko-js/marko/commit/69581baff368d6a17a980a1b746d8a96a6a9afbc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve serialization errors.

- [#2523](https://github.com/marko-js/marko/pull/2523) [`69581ba`](https://github.com/marko-js/marko/commit/69581baff368d6a17a980a1b746d8a96a6a9afbc) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor scope serialization compiler apis.

## 0.3.42

### Patch Changes

- [#2520](https://github.com/marko-js/marko/pull/2520) [`bc3189e`](https://github.com/marko-js/marko/commit/bc3189e97ecf9a3fc9d4933428d21edae68a86e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Restore original native tag internal state before calling change handlers.

- [#2522](https://github.com/marko-js/marko/pull/2522) [`2687edc`](https://github.com/marko-js/marko/commit/2687edc5a285bc32f1c2e55d290fa888c3c2b906) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue serializing attribute tag iterables.

- [#2522](https://github.com/marko-js/marko/pull/2522) [`2687edc`](https://github.com/marko-js/marko/commit/2687edc5a285bc32f1c2e55d290fa888c3c2b906) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve non dimensional css property regexp (minor improvement to bundle size).

## 0.3.41

### Patch Changes

- [#2518](https://github.com/marko-js/marko/pull/2518) [`ad31acf`](https://github.com/marko-js/marko/commit/ad31acf7ec4743d09248c31fbeaf1134da006d26) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues related to controlled checkedValue input radios.

## 0.3.40

### Patch Changes

- [#2515](https://github.com/marko-js/marko/pull/2515) [`baedba4`](https://github.com/marko-js/marko/commit/baedba443938085da5945ae88882715dd986f13d) Thanks [@rturnq](https://github.com/rturnq)! - De-opt to dynamic tag for all tag names which are not string literals or custom tag identifiers to fix DOM compilation of complex expressions.

## 0.3.39

### Patch Changes

- [#2511](https://github.com/marko-js/marko/pull/2511) [`993e6e0`](https://github.com/marko-js/marko/commit/993e6e08eeb13ff455bca98aabb61c5fec161b04) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure upstream aliases included in stateful ref checks.

## 0.3.38

### Patch Changes

- [#2508](https://github.com/marko-js/marko/pull/2508) [`bd59c96`](https://github.com/marko-js/marko/commit/bd59c96a0d8d96d4e98d55ba33a0def98f7bc507) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor if client side runtime to avoid registraion and employ the same optimizations as `for`.

## 0.3.37

### Patch Changes

- [#2504](https://github.com/marko-js/marko/pull/2504) [`edcb4e9`](https://github.com/marko-js/marko/commit/edcb4e9d0ecbf9d25ab214d1732c5dcf26be21d0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with a for loop with a single text node inside, and before.

- [#2507](https://github.com/marko-js/marko/pull/2507) [`9d1ea70`](https://github.com/marko-js/marko/commit/9d1ea70068b502a88db31f39c531cef285aa3b59) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with for/if html scope information being output to the wrong block.

- [#2506](https://github.com/marko-js/marko/pull/2506) [`e69c13e`](https://github.com/marko-js/marko/commit/e69c13eabffded618787df93e678d7724ff56bc8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - When using the bound attribute syntax, prefer to create a simple shared function that assigns to the bound variable.

- [#2507](https://github.com/marko-js/marko/pull/2507) [`9d1ea70`](https://github.com/marko-js/marko/commit/9d1ea70068b502a88db31f39c531cef285aa3b59) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Handle mutations to select options when in controlled mode.

- [#2506](https://github.com/marko-js/marko/pull/2506) [`14ffe18`](https://github.com/marko-js/marko/commit/14ffe18ddf76e4d6108e4eb8218b26f552ee3866) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where function registry ids were not unique.

## 0.3.36

### Patch Changes

- [#2502](https://github.com/marko-js/marko/pull/2502) [`a072aba`](https://github.com/marko-js/marko/commit/a072abac6d21d70f6dde0e23fd00681736fb9134) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Update list of pure functions.

## 0.3.35

### Patch Changes

- [#2500](https://github.com/marko-js/marko/pull/2500) [`e8f7931`](https://github.com/marko-js/marko/commit/e8f793150a922ef78b39aa5a087e6d3f34670965) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid serializing child scope references unless using a tag var or providing stateful attrs.

- [#2500](https://github.com/marko-js/marko/pull/2500) [`e8f7931`](https://github.com/marko-js/marko/commit/e8f793150a922ef78b39aa5a087e6d3f34670965) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix compilation error when passing input to a template which doesn't use input at all.

## 0.3.34

### Patch Changes

- [#2498](https://github.com/marko-js/marko/pull/2498) [`48a9cfb`](https://github.com/marko-js/marko/commit/48a9cfba5021e72ee54270731359e1bc9c9b1121) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure function analysis is applied to the root function only and not closures.

- [#2498](https://github.com/marko-js/marko/pull/2498) [`48a9cfb`](https://github.com/marko-js/marko/commit/48a9cfba5021e72ee54270731359e1bc9c9b1121) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid hoisting functions under a call/new expression.

## 0.3.33

### Patch Changes

- [#2496](https://github.com/marko-js/marko/pull/2496) [`536081d`](https://github.com/marko-js/marko/commit/536081d43069e78ecf198af93f66fa000218e13e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix resuming tag vars.

## 0.3.32

### Patch Changes

- [#2494](https://github.com/marko-js/marko/pull/2494) [`7101f5b`](https://github.com/marko-js/marko/commit/7101f5ba83d2ca097187c3a381959f42a885cdf7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with owner scope for assignments to closures not being serialized.

## 0.3.31

### Patch Changes

- [#2492](https://github.com/marko-js/marko/pull/2492) [`64e53bb`](https://github.com/marko-js/marko/commit/64e53bb979c133a03999ceb18e6f277a0f6549d4) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with generating code for static repeated attribute tags.

## 0.3.30

### Patch Changes

- [#2490](https://github.com/marko-js/marko/pull/2490) [`07f97f1`](https://github.com/marko-js/marko/commit/07f97f187a320d6476fb77eef520a2d2f6ca2a73) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where details and dialog elements were incorrectly running change handlers when the value had not changed.

## 0.3.29

### Patch Changes

- [#2488](https://github.com/marko-js/marko/pull/2488) [`c6f9927`](https://github.com/marko-js/marko/commit/c6f99275327489709b4934326075586baee5ad39) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support namespaced tags (svg/math).

## 0.3.28

### Patch Changes

- [#2485](https://github.com/marko-js/marko/pull/2485) [`09c0558`](https://github.com/marko-js/marko/commit/09c0558a1b26df2d828d56bd853f885a17683e38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where streams that had aborted but then finished were swallowing the abort error.

- [#2485](https://github.com/marko-js/marko/pull/2485) [`09c0558`](https://github.com/marko-js/marko/commit/09c0558a1b26df2d828d56bd853f885a17683e38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add errors with debug info when attempting to serialize a non serializable value.

- [#2485](https://github.com/marko-js/marko/pull/2485) [`09c0558`](https://github.com/marko-js/marko/commit/09c0558a1b26df2d828d56bd853f885a17683e38) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure Marko 5 renderBodies are serialized properly across the compat layer.

- Updated dependencies [[`09c0558`](https://github.com/marko-js/marko/commit/09c0558a1b26df2d828d56bd853f885a17683e38)]:
  - @marko/compiler@5.39.12

## 0.3.27

### Patch Changes

- [#2483](https://github.com/marko-js/marko/pull/2483) [`0135f5b`](https://github.com/marko-js/marko/commit/0135f5b55495aef81f081db1a909d4be153bf3e4) Thanks [@rturnq](https://github.com/rturnq)! - Branch end nodes could end up being shared in resume, insert new branch after previous end node

- [#2480](https://github.com/marko-js/marko/pull/2480) [`622d328`](https://github.com/marko-js/marko/commit/622d328858bc857e8622d0b14105726641ab66d5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Minor refactoring and cleanup.

- [#2482](https://github.com/marko-js/marko/pull/2482) [`99c7428`](https://github.com/marko-js/marko/commit/99c7428302af89fd7b440ab41856d67311fc045e) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Ignore events during the render phase

## 0.3.26

### Patch Changes

- [#2479](https://github.com/marko-js/marko/pull/2479) [`87fdb82`](https://github.com/marko-js/marko/commit/87fdb82645ddefe9953c467d476fc6344ccd4d1d) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix nested branch scope signals

- [#2476](https://github.com/marko-js/marko/pull/2476) [`36eab94`](https://github.com/marko-js/marko/commit/36eab947c870b98135a1e391acd56b6687def4f2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Start tag/scope/reorder ids at 1.

- [#2476](https://github.com/marko-js/marko/pull/2476) [`f481b92`](https://github.com/marko-js/marko/commit/f481b92002f8faa44537a5e8ce45667f488e06e2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor render queue sorting.

- [#2478](https://github.com/marko-js/marko/pull/2478) [`033332e`](https://github.com/marko-js/marko/commit/033332ed5fd7afbe2709cc2be91367c06dc4e531) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Minor refactoring.

## 0.3.25

### Patch Changes

- [#2474](https://github.com/marko-js/marko/pull/2474) [`52d26c3`](https://github.com/marko-js/marko/commit/52d26c36c8cb8340c36a4ea42f816084ecb47a74) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with incorrect render sorting for newly created scopes.

## 0.3.24

### Patch Changes

- [#2472](https://github.com/marko-js/marko/pull/2472) [`4608c46`](https://github.com/marko-js/marko/commit/4608c4689cad67a55719f5a5e57fd1845c69d68c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Switch back to HTMLTemplateElement for parsing client side html content to avoid automatic tag insertions from the document range api.

## 0.3.23

### Patch Changes

- [#2470](https://github.com/marko-js/marko/pull/2470) [`218c436`](https://github.com/marko-js/marko/commit/218c43674e478062cdbc0fcbaef0dc13cd79107f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where code within a control flow could execute after the control flow was removed.

- [#2469](https://github.com/marko-js/marko/pull/2469) [`f99d363`](https://github.com/marko-js/marko/commit/f99d363cd0597be495d486f48395192842da7262) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Edit TypeScript names for event handlers

- [#2468](https://github.com/marko-js/marko/pull/2468) [`2762924`](https://github.com/marko-js/marko/commit/276292455b16bbbd2869f465b7af5f891f88fa6d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue concatinating effects in html writer.

- [#2470](https://github.com/marko-js/marko/pull/2470) [`218c436`](https://github.com/marko-js/marko/commit/218c43674e478062cdbc0fcbaef0dc13cd79107f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve tags / class api interop layer for destroyed tags.

- Updated dependencies [[`218c436`](https://github.com/marko-js/marko/commit/218c43674e478062cdbc0fcbaef0dc13cd79107f)]:
  - @marko/compiler@5.39.11

## 0.3.22

### Patch Changes

- [#2466](https://github.com/marko-js/marko/pull/2466) [`34e85cc`](https://github.com/marko-js/marko/commit/34e85ccd4f1944372ac6ed0a0911fdd9be2eac6c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure external style files are imported for tags api component.

## 0.3.21

### Patch Changes

- [#2464](https://github.com/marko-js/marko/pull/2464) [`68b904f`](https://github.com/marko-js/marko/commit/68b904f6a1751b1648421447abb8b438af3c22b3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue reading custom tag var closures.

## 0.3.20

### Patch Changes

- [#2460](https://github.com/marko-js/marko/pull/2460) [`d9cc4e7`](https://github.com/marko-js/marko/commit/d9cc4e723abb53a5d5a6c090935facd7745146c2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with attempting to hoist a member expression that was a computed identifier.

- [#2461](https://github.com/marko-js/marko/pull/2461) [`e6ffdbe`](https://github.com/marko-js/marko/commit/e6ffdbe6781385bd3ae7cfab9e16d349eda7cb0c) Thanks [@LuLaValva](https://github.com/LuLaValva)! - Fix adjacent bound values

- [#2459](https://github.com/marko-js/marko/pull/2459) [`1722472`](https://github.com/marko-js/marko/commit/172247289a195c1e3fd43ff1bbcb548ed53ff3cf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix element references when used as the argument of a call expression.

## 0.3.19

### Patch Changes

- [#2458](https://github.com/marko-js/marko/pull/2458) [`76b3083`](https://github.com/marko-js/marko/commit/76b3083a06741f2a636cf3c21fb53fd7c22290eb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add basic ssr try tag.

- [#2456](https://github.com/marko-js/marko/pull/2456) [`5cc3648`](https://github.com/marko-js/marko/commit/5cc3648eb5cc20df621c3a89e31ae84014d0a078) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix async runtime placeholder duplication and race condition.

- [#2458](https://github.com/marko-js/marko/pull/2458) [`491413d`](https://github.com/marko-js/marko/commit/491413d2ec93ae136c6417dd19b339f7f1cd2afd) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add await tag ssr.

## 0.3.18

### Patch Changes

- [#2451](https://github.com/marko-js/marko/pull/2451) [`602eaad`](https://github.com/marko-js/marko/commit/602eaad0a48047b2fb678b8e77d6b345a0930b8d) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid swallowing errors when resolved paths in marko.json files could not be resolve (now leaves the value as is, previously would ignore the path).

- [#2449](https://github.com/marko-js/marko/pull/2449) [`6cf4978`](https://github.com/marko-js/marko/commit/6cf4978d765914e1d1c3ee62a3c691ce20c4903b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support aggregate errors when final error is a HTMLJS parser error.

- Updated dependencies [[`602eaad`](https://github.com/marko-js/marko/commit/602eaad0a48047b2fb678b8e77d6b345a0930b8d), [`6cf4978`](https://github.com/marko-js/marko/commit/6cf4978d765914e1d1c3ee62a3c691ce20c4903b)]:
  - @marko/compiler@5.39.9

## 0.3.17

### Patch Changes

- [#2445](https://github.com/marko-js/marko/pull/2445) [`b12d7a9`](https://github.com/marko-js/marko/commit/b12d7a9b76dd9fca89ed717b8491b08d5e927fe0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add engines field to package.json

- Updated dependencies [[`b12d7a9`](https://github.com/marko-js/marko/commit/b12d7a9b76dd9fca89ed717b8491b08d5e927fe0)]:
  - @marko/compiler@5.39.8

## 0.3.16

### Patch Changes

- [#2443](https://github.com/marko-js/marko/pull/2443) [`c0232bc`](https://github.com/marko-js/marko/commit/c0232bc85edd86fa7ad68dede34af3fbfe892052) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add missing PURE comment to dom runtime.

## 0.3.15

### Patch Changes

- [#2441](https://github.com/marko-js/marko/pull/2441) [`cfd6906`](https://github.com/marko-js/marko/commit/cfd6906752eea9ea1b8f274668baf324ee186890) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Release Marko 6 beta with `next` prefix for easier semver targeting.

## 0.3.14

### Patch Changes

- [#2438](https://github.com/marko-js/marko/pull/2438) [`4b6c613`](https://github.com/marko-js/marko/commit/4b6c6135badad6db7e4a8f0f59fb005ed66b04fa) Thanks [@mlrawlings](https://github.com/mlrawlings)! - use tags/ instead of components/ for runtime-tags

- [#2439](https://github.com/marko-js/marko/pull/2439) [`8ebe566`](https://github.com/marko-js/marko/commit/8ebe566854179ad8cf8cfca7858d607ab208c01e) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix: remove duplicate imports of compat runtime

- [#2436](https://github.com/marko-js/marko/pull/2436) [`a364d1e`](https://github.com/marko-js/marko/commit/a364d1ebd85d0a71c49018c614ca9424fc7e5976) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Rename renderBody to content for tags api.

- Updated dependencies [[`4b6c613`](https://github.com/marko-js/marko/commit/4b6c6135badad6db7e4a8f0f59fb005ed66b04fa), [`8ebe566`](https://github.com/marko-js/marko/commit/8ebe566854179ad8cf8cfca7858d607ab208c01e)]:
  - @marko/compiler@5.39.7

## 0.3.13

### Patch Changes

- [#2434](https://github.com/marko-js/marko/pull/2434) [`6a235a8`](https://github.com/marko-js/marko/commit/6a235a88813cd45a8704060e4fac3ed82c2f3437) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve registry id normalization.

- Updated dependencies [[`6a235a8`](https://github.com/marko-js/marko/commit/6a235a88813cd45a8704060e4fac3ed82c2f3437)]:
  - @marko/compiler@5.39.6

## 0.3.12

### Patch Changes

- [#2432](https://github.com/marko-js/marko/pull/2432) [`6078d47`](https://github.com/marko-js/marko/commit/6078d474c2285df8a22705d0d4edeccb7a4bd204) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix exported types.

## 0.3.11

### Patch Changes

- [#2429](https://github.com/marko-js/marko/pull/2429) [`f3416e1`](https://github.com/marko-js/marko/commit/f3416e1d9352892e8a603d7196cc685c2f88fe26) Thanks [@mlrawlings](https://github.com/mlrawlings)! - fix controllable details toggle loop

## 0.3.10

### Patch Changes

- [#2428](https://github.com/marko-js/marko/pull/2428) [`22cc604`](https://github.com/marko-js/marko/commit/22cc604e38ffc957195349c710cae340dd1a7825) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add tags api runtime types.

- [#2428](https://github.com/marko-js/marko/pull/2428) [`e72fa84`](https://github.com/marko-js/marko/commit/e72fa84a7293bd348a39e20b011228dfd937322f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade dependencies.

## 0.3.9

### Patch Changes

- [#2426](https://github.com/marko-js/marko/pull/2426) [`2142dfd`](https://github.com/marko-js/marko/commit/2142dfd05d6b6ebc5f55883ca13a15847cdb07fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use statement parsing for script tag to improve sourcemap accuracy.

- [#2426](https://github.com/marko-js/marko/pull/2426) [`2142dfd`](https://github.com/marko-js/marko/commit/2142dfd05d6b6ebc5f55883ca13a15847cdb07fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue where negative sourcemap offets leaning to the previous line were outputting incorrect values.

## 0.3.8

### Patch Changes

- [#2424](https://github.com/marko-js/marko/pull/2424) [`0c6fea2`](https://github.com/marko-js/marko/commit/0c6fea2f0f8ae8024a3dd8dff46d08805b779a08) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix tag-types not being exposed.

## 0.3.7

### Patch Changes

- [`e60bd4f`](https://github.com/marko-js/marko/commit/e60bd4fd25ccee475dad49195fca64024a6164bf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix incorrect filepath for marko babel transform.

## 0.3.6

### Patch Changes

- [#2420](https://github.com/marko-js/marko/pull/2420) [`4a980fe`](https://github.com/marko-js/marko/commit/4a980fe444299f095f0f423767d5340e15c33682) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix publish alias issue.

## 0.3.5

### Patch Changes

- [#2418](https://github.com/marko-js/marko/pull/2418) [`00e7392`](https://github.com/marko-js/marko/commit/00e7392361a17f49345400d53644bcee13e9b375) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue when parsing embedded script code with negative offset locations.

## 0.3.4

### Patch Changes

- [#2416](https://github.com/marko-js/marko/pull/2416) [`619c87f`](https://github.com/marko-js/marko/commit/619c87faeebc31f6885bbb868fc89bab8a90ebea) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix package json repository config.

## 0.3.3

### Patch Changes

- [#2414](https://github.com/marko-js/marko/pull/2414) [`58c8886`](https://github.com/marko-js/marko/commit/58c8886cb99bfbaa763f4eecfe636b4d374f6a68) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Attempt 2 at release alias via github action.

## 0.3.2

### Patch Changes

- [#2412](https://github.com/marko-js/marko/pull/2412) [`3e660d8`](https://github.com/marko-js/marko/commit/3e660d8602b77d4c657558e913a19f4f7b43e65b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Attempt 1 to alias tags api to marko@6

## 0.3.1

### Patch Changes

- [#2410](https://github.com/marko-js/marko/pull/2410) [`2f68463`](https://github.com/marko-js/marko/commit/2f6846382a7f6ad5de10a0978a69a16fa37c6dc0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Create marko@6 publish alias scripts.

- [#2410](https://github.com/marko-js/marko/pull/2410) [`2f68463`](https://github.com/marko-js/marko/commit/2f6846382a7f6ad5de10a0978a69a16fa37c6dc0) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use relative paths for tags translator to tags runtime.

## 0.3.0

### Minor Changes

- [#2408](https://github.com/marko-js/marko/pull/2408) [`2be37f7`](https://github.com/marko-js/marko/commit/2be37f72d3030621e2f85b6615731a5af24e0211) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Merge translator packages into their respective runtime packages.

## 0.2.5

### Patch Changes

- [#2404](https://github.com/marko-js/marko/pull/2404) [`fbc0cef`](https://github.com/marko-js/marko/commit/fbc0cefb860cd91142231df04c05b7e4c0d1b1ee) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Upgrade all dependencies. Fix support for latest babel version.

## 0.2.4

### Patch Changes

- [#2399](https://github.com/marko-js/marko/pull/2399) [`032afa1`](https://github.com/marko-js/marko/commit/032afa125b19969346639ac99ae9740521d0c3a2) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor and improve logic around functon registration, binding renaming, and binding assignments.

- [#2401](https://github.com/marko-js/marko/pull/2401) [`46f8d7c`](https://github.com/marko-js/marko/commit/46f8d7cfba231d1ab724fec83f07d1192d5d4d7f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add support for tags API script tag.

## 0.2.3

### Patch Changes

- [#2382](https://github.com/marko-js/marko/pull/2382) [`fefe9ae`](https://github.com/marko-js/marko/commit/fefe9ae6681beaf15728afb48ce64e86030853b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure native tag controlled elements and event handler scopes are serialized.

- [#2392](https://github.com/marko-js/marko/pull/2392) [`c7bcf4b`](https://github.com/marko-js/marko/commit/c7bcf4b363a5b7824fa8222b6a01dbf139a25528) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issues with dynamic for by attribute.

## 0.2.2

### Patch Changes

- [#2378](https://github.com/marko-js/marko/pull/2378) [`ecfba07`](https://github.com/marko-js/marko/commit/ecfba07954ecfd80c1f2eecfe7791529278e801b) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add trailing HTML api and ensure that closing `</body>` and `</html>` are always appended to the end of the stream if they are rendered.

## 0.2.1

### Patch Changes

- [#2376](https://github.com/marko-js/marko/pull/2376) [`07de4fc`](https://github.com/marko-js/marko/commit/07de4fc6fb3a17d2c059292bfade4ef0e22d9cec) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose psuedo internal `$global.__flush__` api to be used by bundler integrations.

## 0.2.0

### Minor Changes

- [#2374](https://github.com/marko-js/marko/pull/2374) [`d8a9ee5`](https://github.com/marko-js/marko/commit/d8a9ee58a0ce0428c858886a3493aca0b9e91084) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Support valueChange attribute on `<return>` tag.

## 0.1.25

### Patch Changes

- [#2370](https://github.com/marko-js/marko/pull/2370) [`263e548`](https://github.com/marko-js/marko/commit/263e548ed8d00d6743ac3cb102730e2190866a0f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix race condition with debug mode scheduler.

## 0.1.24

### Patch Changes

- [#2364](https://github.com/marko-js/marko/pull/2364) [`cbcd7ec`](https://github.com/marko-js/marko/commit/cbcd7ecd3bb6a670c0cbd90f02b3a16332a71282) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add `return` method to asyncIterator on render method to better support apis that expect it to be there.

## 0.1.23

### Patch Changes

- [#2360](https://github.com/marko-js/marko/pull/2360) [`c94a263`](https://github.com/marko-js/marko/commit/c94a2633899ac71f56b7c0dda2b0f7fb04253e27) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with referencing $global in tags api SSR.

- [#2363](https://github.com/marko-js/marko/pull/2363) [`e4f385f`](https://github.com/marko-js/marko/commit/e4f385f7b0071b55675492ff9aa983fa1fc59ba1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use same event handler name normalization and check between translator and runtime.

## 0.1.22

### Patch Changes

- [#2358](https://github.com/marko-js/marko/pull/2358) [`76951d8`](https://github.com/marko-js/marko/commit/76951d887d02e6f0dd3f0fe1345721d4a94a0069) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Always use MarkoTagBody AST nodes for control flow (even with attribute tags). This fixes a regression with the @marko/tags-api-preview and is more accurate to what is actually happening, especially from a variable scoping perspective.

## 0.1.21

### Patch Changes

- [#2356](https://github.com/marko-js/marko/pull/2356) [`7492eb8`](https://github.com/marko-js/marko/commit/7492eb819faf164fcbde34648dcfe72c406665f2) Thanks [@mlrawlings](https://github.com/mlrawlings)! - compiled output cleanup

## 0.1.20

### Patch Changes

- [#2354](https://github.com/marko-js/marko/pull/2354) [`a4069c2`](https://github.com/marko-js/marko/commit/a4069c2054f3168dd8f88a2be92faa510388e80c) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Add "value" attribute support to textarea and support controllable textarea's.

## 0.1.19

### Patch Changes

- [#2352](https://github.com/marko-js/marko/pull/2352) [`b32b01f`](https://github.com/marko-js/marko/commit/b32b01f66170ad551a25ac43567237a5f40faafb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with controllable elements inside a shadowroot.

## 0.1.18

### Patch Changes

- [#2350](https://github.com/marko-js/marko/pull/2350) [`6501821`](https://github.com/marko-js/marko/commit/6501821981f2c01008403dac4bb6f02a76e6ff51) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Misc improvements and refactoring to controllable inputs.

## 0.1.17

### Patch Changes

- [#2344](https://github.com/marko-js/marko/pull/2344) [`bafeac1`](https://github.com/marko-js/marko/commit/bafeac1db6acc73e5c38ade2a078485df28670b8) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor attribute tag analysis and attribute translation to improve dead code removal.

## 0.1.16

### Patch Changes

- [#2340](https://github.com/marko-js/marko/pull/2340) [`33a1ba6`](https://github.com/marko-js/marko/commit/33a1ba61cdc47e56441ba3c9e9173372c4b8b6fa) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Switch <for> tag output to use a shared runtime.

## 0.1.15

### Patch Changes

- [#2330](https://github.com/marko-js/marko/pull/2330) [`76b7a00`](https://github.com/marko-js/marko/commit/76b7a00163a8054bf659a473b85486ceed657b61) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Refactor and simplify template parsing to use the Range api.

- [#2330](https://github.com/marko-js/marko/pull/2330) [`def0e6c`](https://github.com/marko-js/marko/commit/def0e6c308dd44d2cdc9f7a4340e29f8e26272fb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Preffer `||=` over `??=` in the runtime since it downtranspiles to less code.

- [#2330](https://github.com/marko-js/marko/pull/2330) [`b582929`](https://github.com/marko-js/marko/commit/b582929fbd5ab52c42208dd8e8d20663b8ab35b1) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Ensure change handler error message are behind a debug guard

- [#2331](https://github.com/marko-js/marko/pull/2331) [`e4a6d8b`](https://github.com/marko-js/marko/commit/e4a6d8b46cfd852b2b45437dc2094f5065b6f6f5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Make Template instances renderers (no longer access template renderer from "\_" property). Improve dynamic tag value normalization.

- [#2331](https://github.com/marko-js/marko/pull/2331) [`bdbe303`](https://github.com/marko-js/marko/commit/bdbe3037246d22776b45cae282a9571b263a15c5) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove "bindFunction" internal api, add support for serializing element references.

- [#2330](https://github.com/marko-js/marko/pull/2330) [`7199f87`](https://github.com/marko-js/marko/commit/7199f879a6e5cad26ba33ee486690d8a5bdb902e) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove "Before" and "After" walk codes since they are not used by the compiler and are not necessary.

- [#2331](https://github.com/marko-js/marko/pull/2331) [`8fe4e50`](https://github.com/marko-js/marko/commit/8fe4e502259a53719963087547c2ca1511106425) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Share html parsing logic between dynamic html runtime and template parsing.

## 0.1.14

### Patch Changes

- [#2309](https://github.com/marko-js/marko/pull/2309) [`2a971ce`](https://github.com/marko-js/marko/commit/2a971ce6617bf98f79c0b0840467c15ce413b0c9) Thanks [@rturnq](https://github.com/rturnq)! - Fix scope cleanup, make signals order independant and various fixes

## 0.1.13

### Patch Changes

- [#2296](https://github.com/marko-js/marko/pull/2296) [`81c5c0e`](https://github.com/marko-js/marko/commit/81c5c0e0436dc694f09c722f2103bfdc9cb3844f) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve support for @marko/compat.

## 0.1.12

### Patch Changes

- [#2293](https://github.com/marko-js/marko/pull/2293) [`3464f38`](https://github.com/marko-js/marko/commit/3464f389036047a19845ab1a74e11d82ff9ca946) Thanks [@rturnq](https://github.com/rturnq)! - Fix walker incorrectly getting next node when using OVER with a single node

## 0.1.11

### Patch Changes

- [#2284](https://github.com/marko-js/marko/pull/2284) [`d0723d3`](https://github.com/marko-js/marko/commit/d0723d398338d86b48524e230fe24d93d62ee19a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix off by one issue for static statement sourcemaps (eg import) and for concise mode tags.

## 0.1.10

### Patch Changes

- [#2282](https://github.com/marko-js/marko/pull/2282) [`32e2eff`](https://github.com/marko-js/marko/commit/32e2eff5c3ecdcb36f7b6ed98ea2a1e705538a29) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Improve handling of sourcemaps for inline style blocks and tags.

- [#2281](https://github.com/marko-js/marko/pull/2281) [`10f61e2`](https://github.com/marko-js/marko/commit/10f61e206b81977de71a4054cf10d7ee497e3df3) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Minor improvement to inlined hydration output for tags api runtime

## 0.1.9

### Patch Changes

- [#2277](https://github.com/marko-js/marko/pull/2277) [`ce88d81`](https://github.com/marko-js/marko/commit/ce88d8194f98b4010032634f5427021810f6acdb) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix "off by one" issue with source location information when the index was at the start of the line.

## 0.1.8

### Patch Changes

- [#2274](https://github.com/marko-js/marko/pull/2274) [`5cea7d6`](https://github.com/marko-js/marko/commit/5cea7d65ead9b58d7d7d244078d279d561fd3ea7) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize javascript parsing helpers to pass in start line / column information to babel rather than faking it with whitespace.

  For large templates this can have a significant impact on parsing performance.

## 0.1.7

### Patch Changes

- [#2252](https://github.com/marko-js/marko/pull/2252) [`339c28d`](https://github.com/marko-js/marko/commit/339c28dd590dc15b6a1011f38411809060f1a4ba) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Allow diagnostic fixes in parse stage.

## 0.1.6

### Patch Changes

- [#2240](https://github.com/marko-js/marko/pull/2240) [`a6bac65`](https://github.com/marko-js/marko/commit/a6bac65c114a22ac705490f9fbf2a81463762cd1) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Stale closure bug

## 0.1.5

### Patch Changes

- [#2171](https://github.com/marko-js/marko/pull/2171) [`a2ce696`](https://github.com/marko-js/marko/commit/a2ce6968c4ef227dcc0f1d45d74305eb85b688e6) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Use console.createTask to preserve stack trace when queing.

- [#2171](https://github.com/marko-js/marko/pull/2171) [`608b57a`](https://github.com/marko-js/marko/commit/608b57ae44a14a77cceace880e180d28a0c5f305) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Optimize empty marker code not being stripped if unused

## 0.1.4

### Patch Changes

- [#2161](https://github.com/marko-js/marko/pull/2161) [`8ff7488`](https://github.com/marko-js/marko/commit/8ff74884311982b3f8895f47f9cbf8b31c6557b9) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using mutable exported bindings for stream data access in tags api. (It did not work in Vite/Rollup)

- [#2159](https://github.com/marko-js/marko/pull/2159) [`f9cf946`](https://github.com/marko-js/marko/commit/f9cf9467cd7e0cb59dd3254f9695a56434e97743) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with interop translator incorrectly caching feature detection in parse stage with incomplete program.

- [#2159](https://github.com/marko-js/marko/pull/2159) [`f9cf946`](https://github.com/marko-js/marko/commit/f9cf9467cd7e0cb59dd3254f9695a56434e97743) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Expose runtime entry file information for tags api.

## 0.1.3

### Patch Changes

- [#2156](https://github.com/marko-js/marko/pull/2156) [`cbb9f95`](https://github.com/marko-js/marko/commit/cbb9f95cb09d27e739d017cf7734d9f7b6149adf) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Avoid using internal mangled props from tags api in the interop runtime.

## 0.1.2

### Patch Changes

- [#2138](https://github.com/marko-js/marko/pull/2138) [`105c26b`](https://github.com/marko-js/marko/commit/105c26bd4f7f37bd6073e4795b01b83d31ecda06) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Fix issue with package json src/dist override script.

## 0.1.1

### Patch Changes

- [#2136](https://github.com/marko-js/marko/pull/2136) [`6546c68`](https://github.com/marko-js/marko/commit/6546c68346f6935c98419626662088571549852a) Thanks [@DylanPiercey](https://github.com/DylanPiercey)! - Remove private field from package.json

## 0.1.0

### Minor Changes

- [#2004](https://github.com/marko-js/marko/pull/2004) [`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Release alpha of tags api translator/runtime.

- [#2004](https://github.com/marko-js/marko/pull/2004) [`2704819`](https://github.com/marko-js/marko/commit/27048199d6a0ee48ed8118e9f7017a94c7dc4f3d) Thanks [@mlrawlings](https://github.com/mlrawlings)! - Add `mount` api for client rendered components and expose `Symbol.asyncIterator` for server rendered components.
