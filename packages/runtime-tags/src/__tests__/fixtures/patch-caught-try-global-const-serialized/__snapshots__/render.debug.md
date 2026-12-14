# Render `{"$global":{"fail":true,"label":"a","serializedGlobals":["label"]}}`
```html
<div>
  <button>
    a
  </button>
</div>
```

# Update `{"$global":{"fail":true,"label":"b","serializedGlobals":["label"]}}`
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

# Update `{"$global":{"fail":true,"label":"c","serializedGlobals":["label"]}}`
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
