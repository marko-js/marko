# Render `{"show":false,"promise":{},"attrs":{"data-x":"x0"},"$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"show":true,"promise":{},"attrs":{"data-x":"x1"},"$global":{"cspNonce":"SECRET_patch1"}}`
```html
<p>
  v1
</p>
```
## Change
```
INSERT: style, style, p
```

# Update connectedWithNonce

# Update `{"show":true,"promise":{},"attrs":{"data-x":"x2"},"$global":{"cspNonce":"SECRET_patch2"}}`
```html
<p>
  v2
</p>
```
## Change
```
UPDATE: style[data-x] "x1" => "x2"
UPDATE: p::text "v1" => "v2"
```

# Update connectedWithNonce
