# Render `{"items":[]}`

# Update defineRow

# Update `{"items":[{"id":"a","label":"A"}]}`
```html
<x-row
  data-id="a"
  label="A"
/>
```
## Change
```
INSERT: x-row
```

# Update connectedWith

# Update `{"items":[{"id":"b","label":"B"},{"id":"a","label":"A"}]}`
```html
<x-row
  data-id="b"
  label="B"
/>
<x-row
  data-id="a"
  label="A"
/>
```
## Change
```
INSERT: x-row:nth-of-type(1)
```

# Update connectedWith

# Update `{"items":[{"id":"a","label":"A"},{"id":"c","label":"C"}]}`
```html
<x-row
  data-id="a"
  label="A"
/>
<x-row
  data-id="c"
  label="C"
/>
```
## Change
```
REMOVE: x-row
INSERT: x-row:nth-of-type(2)
```

# Update connectedWith
