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
UPDATE: .cM_0::text ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0:c1;}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0:c2;}"
UPDATE: .zAwait::text "v1" => "v2"
```

# Update connectedWithNonce
