# Render `{"show":false,"promise":{},"tint":"c0","$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"show":true,"promise":{},"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<p
  class="zAwait"
>
  v1
</p>
```
## Change
```
INSERT: .cM_0, .zAwait
```

# Update connectedWithNonce

# Update `{"show":true,"promise":{},"tint":"c2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<p
  class="zAwait"
>
  v2
</p>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_b0:c1;}" => ".cM_0~*{--M_b0:c2;}"
UPDATE: .zAwait::text "v1" => "v2"
```

# Update connectedWithNonce
