# Render `{"show":false,"$global":{"label":"a","brand":"A","serializedGlobals":["label","brand"]}}`
```html
<button />
<em>
  a
</em>
<b>
  A
</b>
```
## Console
```
LOG "document" "a"
LOG "document brand" "A"
LOG "document effect" "A"
```

# Update `{"show":true,"$global":{"label":"b","brand":"B","serializedGlobals":["label","brand"]}}`
```html
<button />
<em>
  b
</em>
<b>
  B
</b>
<button />
<i>
  b
</i>
<u>
  B
</u>
```
## Change
```
UPDATE: em::text "a" => "b"
UPDATE: b::text "A" => "B"
INSERT: button:nth-of-type(2), i, u
```
## Console
```
LOG "document brand" "B"
LOG "document" "b"
LOG "created effect" "B"
LOG "document effect" "B"
```

# Update `{"show":true,"$global":{"label":"c","brand":"C","serializedGlobals":["label","brand"]}}`
```html
<button />
<em>
  c
</em>
<b>
  C
</b>
<button />
<i>
  c
</i>
<u>
  C
</u>
```
## Change
```
UPDATE: em::text "b" => "c"
UPDATE: b::text "B" => "C"
UPDATE: i::text "b" => "c"
UPDATE: u::text "B" => "C"
```
## Console
```
LOG "document brand" "C"
LOG "document" "c"
LOG "created brand" "C"
LOG "created" "c"
LOG "document effect" "C"
LOG "created effect" "C"
```
