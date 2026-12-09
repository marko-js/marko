# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`

# Update
```html
<em>
  pkmx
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
INSERT: em::text("pkmx")
INSERT: .toggle
INSERT: .toggle::text("toggle")
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<em>
  qkmx
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "pkmx" => "qkmx"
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
  qkmx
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
UPDATE: em::text " " => "qkmx"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  rkmx
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "qkmx" => "rkmx"
```

# Update assertText
