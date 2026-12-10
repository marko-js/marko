# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<div>
  <button>
    a!
  </button>
</div>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    b!
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "a!" => "b!"
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<div>
  <button>
    c!
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "b!" => "c!"
```
