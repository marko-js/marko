# Render `{"show":false,"attrs":{"data-x":"x0"},"$global":{"cspNonce":"doc"}}`

# Update watchNonces

# Update `{"show":true,"attrs":{"data-x":"x1"},"$global":{"cspNonce":"SECRET_patch1"}}`
## Change
```
INSERT: style, style
```

# Update createdNonces

# Update `{"show":true,"attrs":{"data-x":"x2"},"$global":{"cspNonce":"SECRET_patch2"}}`
## Change
```
UPDATE: style[data-x] "x1" => "x2"
```

# Update createdNonces

# Update `{"show":false,"attrs":{"data-x":"x3"},"$global":{"cspNonce":"SECRET_patch3"}}`
## Change
```
REMOVE: style
REMOVE: style
```

# Update `{"show":true,"attrs":{"data-x":"x4"},"$global":{"cspNonce":"SECRET_patch4"}}`
## Change
```
INSERT: style, style
```

# Update createdNonces
