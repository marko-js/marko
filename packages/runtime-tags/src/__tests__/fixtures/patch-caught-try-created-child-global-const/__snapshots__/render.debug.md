# Render `{"$global":{"data":{"filters":{"fail":false,"label":"a"}},"serializedGlobals":["data"]}}`
```html
<p>
  ok
</p>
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
REMOVE: p
INSERT: span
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

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"d"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    d
  </button>
</span>
```
## Change
```
UPDATE: span > button::text "c" => "d"
```
