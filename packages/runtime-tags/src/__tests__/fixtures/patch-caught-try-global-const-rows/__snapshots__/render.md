# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<b>
  1a
</b>
<b>
  2a
</b>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<b>
  1b
</b>
<b>
  2b
</b>
```
## Change
```
UPDATE: b:nth-of-type(1)::text@1 "a" => "b"
UPDATE: b:nth-of-type(2)::text@1 "a" => "b"
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<b>
  1c
</b>
<b>
  2c
</b>
```
## Change
```
UPDATE: b:nth-of-type(1)::text@1 "b" => "c"
UPDATE: b:nth-of-type(2)::text@1 "b" => "c"
```
