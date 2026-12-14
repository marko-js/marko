# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  pkm
</em>
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`

# Update
```html
<button>
  t
</button>
<em>
  rkm
</em>
```
## Change
```
UPDATE: em::text "pkm" => "rkm"
```

# Update Release

# Update `{"$global":{"brand":"s","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  skm
</em>
```
## Change
```
UPDATE: em::text "rkm" => "skm"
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

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  t
</button>
<em>
  skm
</em>
```
## Change
```
INSERT: em
```
