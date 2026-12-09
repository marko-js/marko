# Render `{"n":2,"$global":{"label":"a","serializedGlobals":["label"]}}`
```html
<p>
  ok
</p>
```

# Update `{"n":2,"late":true,"$global":{"label":"b","serializedGlobals":["label"]}}`
```html
<b>
  late
</b>
<i>
  0:b
</i>
<i>
  1:b
</i>
```
## Change
```
REMOVE: p
INSERT: b, i:nth-of-type(1), i:nth-of-type(2)
```

# Update `{"n":2,"late":true,"$global":{"label":"c","serializedGlobals":["label"]}}`
```html
<b>
  late
</b>
<i>
  0:c
</i>
<i>
  1:c
</i>
```
## Change
```
UPDATE: i:nth-of-type(1)::text@2 "b" => "c"
UPDATE: i:nth-of-type(2)::text@2 "b" => "c"
```
