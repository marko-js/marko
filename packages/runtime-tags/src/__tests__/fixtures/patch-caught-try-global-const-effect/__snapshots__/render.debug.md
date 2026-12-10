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
```

# Update assertLabel
