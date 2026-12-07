# Render

# Update
```html
<p>
  dead
</p>
```
## Change
```
INSERT: p
```

# Update
```html
caught ERROR!
```
## Change
```
REMOVE: p
INSERT: ::text("caught "), ::text("ERROR!")
```

# Update
```html
caught ERROR!
<p>
  d
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "d"
```
