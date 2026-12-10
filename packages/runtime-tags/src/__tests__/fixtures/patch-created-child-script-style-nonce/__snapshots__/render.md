# Render `{"show":false,"attrs":{"data-x":"x0"},"$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"show":true,"attrs":{"data-x":"x1"},"$global":{"cspNonce":"SECRET_patch1"}}`
## Change
```
INSERT: style, style
```

# Update connectedWithNonce

# Update `{"show":true,"attrs":{"data-x":"x2"},"$global":{"cspNonce":"SECRET_patch2"}}`
## Change
```
UPDATE: style[data-x] "x1" => "x2"
```

# Update connectedWithNonce
