---
type: bug
impact: low
effort: med
site: packages/runtime-tags/src/translator/visitors/tag/native-tag.ts › injectsNonce
---

# Set a client-rendered `<html-style>`'s own `nonce` before it connects

A `<html-style nonce=input.nonce>` in a branch the client creates takes its nonce after it connects: the attribute reads an owner's value, so it is a closure's render, which first runs once the branch is in the document. Under `style-src 'nonce-…'` the browser has refused the style by then, and a nonce set later does not re-check it. The closure's value is known as the branch is created, so `nonce` alone could be written in setup from it. A spread that reads an owner's value and holds a `nonce` (`<html-style ...input.attrs>`) is the same case: the element connects with the page's nonce and takes the spread's after, so a policy that allows only the spread's nonce refuses the style.

Check: a fixture in `packages/runtime-tags/src/__tests__/fixtures` with the template `<let/show=false/><button onClick() { show = true }>show</button><if=show><html-style nonce=input.nonce>.e { color: teal }</html-style></if>` and the steps `[{ nonce: "doc" }, watchNonces, click, connectedWithNonce("doc", /color/, 1)]` (`utils/watch-document`) fails with `STYLE nonce set after it connected` in debug ssr, debug csr and optimize ssr. So does the tag written `<html-style ...input.attrs>` with the input `{ attrs: { nonce: "own" }, $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } } }` and `connectedWithNonce("own", /color/, 1)`.
