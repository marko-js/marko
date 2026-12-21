# Render `{"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  pkm
</em>
<button>
  t
</button>
```

# Update `{"$global":{"brand":"q","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qkm
</em>
<button>
  t
</button>
```
## Change
```
UPDATE: em::text "pkm" => "qkm"
```

# Update `{"$global":{"brand":"q","unit":"mi","serializedGlobals":["brand","unit"]}}`
```html
<em>
  qmi
</em>
<button>
  t
</button>
```
## Change
```
UPDATE: em::text "qkm" => "qmi"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  t
</button>
```
## Change
```
REMOVE: em
```

# Update `{"$global":{"brand":"r","unit":"ft","serializedGlobals":["brand","unit"]}}`

# Update
```js
document.querySelector("button").click();
```
```html
<em>
  rft
</em>
<button>
  t
</button>
```
## Change
```
INSERT: em
```

# Update `{"$global":{"brand":"s","unit":"in","serializedGlobals":["brand","unit"]}}`
```html
<em>
  sin
</em>
<button>
  t
</button>
```
## Change
```
UPDATE: em::text "rft" => "sin"
```
