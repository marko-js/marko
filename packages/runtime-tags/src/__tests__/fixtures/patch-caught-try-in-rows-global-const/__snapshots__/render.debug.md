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
REMOVE: b
REMOVE: b
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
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
REMOVE: b
REMOVE: b
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
```
