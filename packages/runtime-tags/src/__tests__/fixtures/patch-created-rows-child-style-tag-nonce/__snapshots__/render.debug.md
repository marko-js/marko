# Render `{"items":[],"tint":"c0","$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"items":[{"id":"a"}],"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<div
  class="zChild"
/>
<p>
  a
</p>
```
## Change
```
INSERT: .cM_0, .zChild, p
```

# Update connectedWithNonce

# Update `{"items":[{"id":"a"},{"id":"b"}],"tint":"c2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<div
  class="zChild"
/>
<p>
  a
</p>
<div
  class="zChild"
/>
<p>
  b
</p>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0:c1;}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19rows-19child-19style-19tag-19nonce-1btags-1bstyled-1amarko_0:c2;}"
INSERT: .cM_1, div:nth-of-type(2), p:nth-of-type(2)
```

# Update connectedWithNonce
