# Render `{"msg":"a","$global":{"label":"g1","serializedGlobals":["label"]}}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"msg":"b","$global":{"label":"g2","serializedGlobals":["label"]}}`
```html
<b>
  caught g2
</b>
```
## Change
```
REMOVE: p
INSERT: b
```

# Update `{"fail":true,"msg":"c","$global":{"label":"g3","serializedGlobals":["label"]}}`
```html
<b>
  caught g3
</b>
```
## Change
```
UPDATE: b::text@7 "g2" => "g3"
```
