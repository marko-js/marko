# Render `{"items":[],"tint":"c0","$global":{"cspNonce":"doc"}}`
```html
<u>
  c0
</u>
```

# Update watchDocument

# Update
```js
globalThis.__STYLE_NONCE_BRANCH_MOVED__ = true;
```

# Update `{"items":[{"id":"a"}],"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`
## Console
```
ERROR Error: A patch changes a branch the page holds no marker for: the `<if>`'s condition differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)

# Update
```js
globalThis.__STYLE_NONCE_BRANCH_MOVED__ = false;
```

# Update `{"items":[{"id":"a"}],"tint":"c2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<u>
  c2
</u>
<p
  class="zFor"
>
  a
</p>
```
## Change
```
UPDATE: u::text "c0" => "c2"
INSERT: .cM_0, .zFor
```

# Update connectedWithNonce
