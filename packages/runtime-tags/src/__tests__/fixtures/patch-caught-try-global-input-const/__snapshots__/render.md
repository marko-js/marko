# Render `{"suffix":"1","$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<div>
  <button>
    a1
  </button>
</div>
```

# Update `{"suffix":"1","$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    b1
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "a1" => "b1"
```

# Update `{"suffix":"2","$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    b2
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "b1" => "b2"
```

# Update `{"suffix":"3","$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<div>
  <button>
    c3
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "b2" => "c3"
```
