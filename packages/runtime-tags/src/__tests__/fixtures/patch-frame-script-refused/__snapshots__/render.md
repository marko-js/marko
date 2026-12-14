# Render `{"label":"a","$global":{"cspNonce":"doc"}}`
```html
<p>
  a
</p>
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```

# Update `{"patchResponse":{"frames":1},"expect":["commit","fail"],"refuseScripts":true}`

# Update `{"label":"c"}`
```html
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "b" => "c"
```
