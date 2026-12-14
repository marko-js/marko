# Render `{"show":false,"$global":{"label":"a","value":{}}}`
```html
<em>
  a x
</em>
```

# Update `{"show":false,"$global":{"label":"b","value":{}}}`
```html
<em>
  b y
</em>
```
## Change
```
UPDATE: em::text@0 "a" => "b"
UPDATE: em::text@2 "x" => "y"
```

# Update `{"show":true,"$global":{"label":"c","value":{}}}`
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
