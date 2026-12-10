# Render `{"show":false,"on":true,"$global":{"label":"L1","serializedGlobals":["label"]}}`

# Update `{"show":true,"on":true,"$global":{"label":"L1","serializedGlobals":["label"]}}`
```html
<button />
<i>
  L1
</i>
```
## Change
```
INSERT: button, i
```

# Update `{"show":true,"on":true,"$global":{"label":"L2","serializedGlobals":["label"]}}`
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
