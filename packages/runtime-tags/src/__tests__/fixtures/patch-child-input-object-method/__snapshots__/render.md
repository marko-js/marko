# Render `{"text":"axbx"}`
```html
<div>
  a
  <b>
    cursor
  </b>
  b
  <b>
    cursor
  </b>
</div>
```

# Update `{"text":"xa"}`
```html
<div>
  <b>
    cursor
  </b>
  a
</div>
```
## Change
```
REMOVE: div > b
REMOVE: div > b
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: div > b, div::text("a")
```
