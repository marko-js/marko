# Render `{"a":true,"label":"one"}`
```html
<em>
  one
</em>
```

# Update `{"a":true,"label":"two"}`
```html
<em>
  two
</em>
```
## Change
```
UPDATE: em::text "one" => "two"
```

# Update `{"a":false,"label":"three"}`
```html
<b>
  three
</b>
```
## Change
```
REMOVE: em
INSERT: b
UPDATE: b::text " " => "three"
```

# Update `{"a":true,"label":"four"}`
```html
<em>
  four
</em>
```
## Change
```
REMOVE: b
INSERT: em
UPDATE: em::text " " => "four"
```
