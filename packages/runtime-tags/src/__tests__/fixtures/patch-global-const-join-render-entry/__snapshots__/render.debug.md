# Render `{"label":"1","$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  a01
</p>
```

# Update `{"label":"2","$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  b02
</p>
```
## Change
```
UPDATE: p::text "a01" => "b02"
```

# Update `{"label":"2","$global":{"brand":"c","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  c02
</p>
```
## Change
```
UPDATE: p::text "b02" => "c02"
```

# Update `{"label":"3","$global":{"brand":"d","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<p>
  d03
</p>
```
## Change
```
UPDATE: p::text "c02" => "d03"
```
