# Render `{"p":{},"$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<div>
  <button>
    va
  </button>
</div>
```

# Update `{"p":{},"$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    vb
  </button>
</div>
```
## Change
```
UPDATE: div > button::text@1 "a" => "b"
```

# Update `{"p":{},"$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<div>
  <button>
    vc
  </button>
</div>
```
## Change
```
UPDATE: div > button::text@1 "b" => "c"
```
