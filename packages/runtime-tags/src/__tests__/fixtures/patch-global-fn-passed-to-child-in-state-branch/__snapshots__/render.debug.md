# Render `{"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  pkm
</em>
<button>
  t
</button>
```

# Update assertText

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

# Update assertText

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

# Update assertText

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

# Update assertText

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

# Update assertText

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

# Update assertText
