# Render

# Update
```html
caught ERROR!
```
## Change
```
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
