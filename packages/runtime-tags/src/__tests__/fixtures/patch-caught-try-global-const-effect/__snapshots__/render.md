# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<div>
  <button>
    x
  </button>
</div>
```

# Update assertLabel

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    x
  </button>
</div>
```
## Change
```
UPDATE: body[data-label] "a" => "b"
UPDATE: body[data-label] "b" => "b"
REMOVE: div
INSERT: div
```

# Update assertLabel

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<div>
  <button>
    x
  </button>
</div>
```
## Change
```
UPDATE: body[data-label] "b" => "c"
UPDATE: body[data-label] "c" => "c"
REMOVE: div
INSERT: div
```

# Update assertLabel
