# Render `{"on":true,"$global":{"label":"L1","serializedGlobals":["label"]}}`
```html
<button />
<b>
  <i>
    L1
  </i>
</b>
```

# Update `{"on":true,"$global":{"label":"L2","serializedGlobals":["label"]}}`
```html
<button />
<b>
  <i>
    L2
  </i>
</b>
```
## Change
```
UPDATE: b > i::text "L1" => "L2"
```
