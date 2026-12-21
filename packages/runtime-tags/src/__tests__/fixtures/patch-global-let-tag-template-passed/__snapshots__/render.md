# Render `{"on":true,"$global":{"label":"L1","serializedGlobals":["label"]}}`
```html
<button />
<i>
  L1
</i>
```

# Update `{"on":true,"$global":{"label":"L2","serializedGlobals":["label"]}}`
```html
<button />
<i>
  L2
</i>
```
## Change
```
UPDATE: i::text "L1" => "L2"
```
