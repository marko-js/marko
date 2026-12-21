# Render `{"wrap":true,"x":"a"}`
```html
<section>
  body a
</section>
```

# Update `{"wrap":false,"x":"b"}`
```html
<div>
  body b
</div>
```
## Change
```
REMOVE: section
INSERT: div
UPDATE: div::text@5 "" => "b"
```

# Update `{"wrap":false,"x":"c"}`
```html
<div>
  body c
</div>
```
## Change
```
UPDATE: div::text@5 "b" => "c"
```

# Update `{"wrap":true,"x":"d"}`
```html
<section>
  body d
</section>
```
## Change
```
REMOVE: div
INSERT: section
INSERT: section::text("body "), section::text("d")
UPDATE: section::text@5 "" => "d"
```
