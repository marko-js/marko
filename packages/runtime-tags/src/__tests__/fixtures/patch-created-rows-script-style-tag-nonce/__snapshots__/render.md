# Render `{"items":[],"tint":"c0","$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"items":[{"id":"a"}],"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<div
  class="zFor"
/>
<p>
  a
</p>
```
## Change
```
INSERT: .cM_0, style, .zFor, p
```

# Update connectedWithNonce

# Update `{"items":[{"id":"a"},{"id":"b"}],"tint":"c2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<div
  class="zFor"
/>
<p>
  a
</p>
<div
  class="zFor"
/>
<p>
  b
</p>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_b0:c1;}" => ".cM_0~*{--M_b0:c2;}"
INSERT: .cM_1, style, div:nth-of-type(2), p:nth-of-type(2)
```

# Update connectedWithNonce
