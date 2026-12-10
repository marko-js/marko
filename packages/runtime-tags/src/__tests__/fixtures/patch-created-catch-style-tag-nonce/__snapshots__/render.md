# Render `{"fail":false,"tint":"c0","$global":{"cspNonce":"doc"}}`
```html
<p>
  ok
</p>
```

# Update watchDocument

# Update `{"fail":true,"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<div
  class="zCatch"
/>
```
## Change
```
REMOVE: p
INSERT: .cM_0, .zCatch
```

# Update connectedWithNonce

# Update `{"fail":true,"tint":"c2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<div
  class="zCatch"
/>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_b0:c1;}" => ".cM_0~*{--M_b0:c2;}"
```

# Update connectedWithNonce
