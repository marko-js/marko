# Render
```html
<p>
  after
</p>
```

# Update
```html
caught ERROR!
<p>
  after
</p>
```
## Change
```
INSERT: ::text("caught "), ::text("ERROR!")
```

# Update
```html
caught ERROR!d
<p>
  after
</p>
```
## Change
```
INSERT: ::text("d")
UPDATE: ::text@13 " " => "d"
```
