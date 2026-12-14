# Render `{"items":[],"attrs":{"data-x":"x0"},"$global":{"cspNonce":"doc"}}`

# Update watchDocument

# Update `{"items":[{"id":"a"}],"attrs":{"data-x":"x1"},"$global":{"cspNonce":"SECRET_patch1"}}`
```html
<p>
  a
</p>
```
## Change
```
INSERT: style, style, p
```

# Update connectedWithNonce

# Update `{"items":[{"id":"a"},{"id":"b"}],"attrs":{"data-x":"x2"},"$global":{"cspNonce":"SECRET_patch2"}}`
```html
<p>
  a
</p>
<p>
  b
</p>
```
## Change
```
UPDATE: style[data-x] "x1" => "x2"
INSERT: style, style, p:nth-of-type(2)
```

# Update connectedWithNonce
