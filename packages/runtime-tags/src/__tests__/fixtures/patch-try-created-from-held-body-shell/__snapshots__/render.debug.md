# Render `{"a":false,"b":false,"$global":{"label":"a","value":{}}}`

# Update `{"a":true,"b":false,"$global":{"label":"b","value":{}}}`
```html
<em>
  b y
</em>
```
## Change
```
INSERT: em
```

# Update `{"a":true,"b":true,"$global":{"label":"c","value":{}}}`
```html
<em>
  c z
</em>
<em>
  c z
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text@0 "b" => "c"
UPDATE: em:nth-of-type(1)::text@2 "y" => "z"
INSERT: em:nth-of-type(2)
```
