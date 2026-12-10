# Render `{"$global":{"a":"x","b":"y","serializedGlobals":["a","b"]}}`
```html
<button>
  t
</button>
<p>
  0xy
</p>
<i>
  y0x
</i>
```

# Update `{"$global":{"a":"z","b":"y","serializedGlobals":["a","b"]}}`
```html
<button>
  t
</button>
<p>
  0zy
</p>
<i>
  y0z
</i>
```
## Change
```
UPDATE: p::text "0xy" => "0zy"
UPDATE: i::text "y0x" => "y0z"
```

# Update `{"$global":{"a":"z","b":"w","serializedGlobals":["a","b"]}}`
```html
<button>
  t
</button>
<p>
  0zw
</p>
<i>
  w0z
</i>
```
## Change
```
UPDATE: p::text "0zy" => "0zw"
UPDATE: i::text "y0z" => "w0z"
```
