# Render `{"show":false,"label":"l0","$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"show":true,"label":"l1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<p
  class="x"
>
  l1
</p>
```
## Change
```
INSERT: style, .x
```

# Update connectedWithNonce

# Update `{"show":false,"label":"l2","$global":{"cspNonce":"SECRET_patch2"}}`
## Change
```
REMOVE: p
REMOVE: style
```

# Update `{"show":true,"label":"l3","$global":{"cspNonce":"SECRET_patch3"}}`
```html
<p
  class="x"
>
  l3
</p>
```
## Change
```
INSERT: style, .x
```

# Update connectedWithNonce
