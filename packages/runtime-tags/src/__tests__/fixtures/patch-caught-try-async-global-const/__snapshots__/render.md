# Render `{"promise":{},"$global":{"data":{"filters":{"label":"a"}}}}`
```html
<div>
  <button>
    a
  </button>
</div>
```

# Update `{"promise":{},"$global":{"data":{"filters":{"label":"b"}}}}`
```html
<div>
  <button>
    b
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "a" => "b"
```

# Update `{"promise":{},"$global":{"data":{"filters":{"label":"c"}}}}`
```html
<div>
  <button>
    c
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "b" => "c"
```
