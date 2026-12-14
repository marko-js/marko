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
