# Render `{"fail":false,"attrs":{"data-x":"x0"},"$global":{"cspNonce":"doc"}}`
```html
<p>
  ok
</p>
```

# Update watchDocument

# Update `{"fail":true,"attrs":{"data-x":"x1"},"$global":{"cspNonce":"SECRET_patch1"}}`
## Change
```
REMOVE: p
INSERT: style, style
```

# Update connectedWithNonce

# Update `{"fail":true,"attrs":{"data-x":"x2"},"$global":{"cspNonce":"SECRET_patch2"}}`
## Change
```
UPDATE: style[data-x] "x1" => "x2"
```

# Update connectedWithNonce
