# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`

# Update
```html
<em>
  pkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em
INSERT: em::text("pkm")
INSERT: .toggle
INSERT: .toggle::text("toggle")
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<em>
  qkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "pkm" => "qkm"
```

# Update assertText

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  qkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em
UPDATE: em::text " " => "qkm"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  rkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "qkm" => "rkm"
```

# Update assertText
