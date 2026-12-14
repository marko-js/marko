# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    a
  </button>
</span>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    b
  </button>
</span>
```
## Change
```
UPDATE: span > button::text "a" => "b"
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    c
  </button>
</span>
```
## Change
```
UPDATE: span > button::text "b" => "c"
```
