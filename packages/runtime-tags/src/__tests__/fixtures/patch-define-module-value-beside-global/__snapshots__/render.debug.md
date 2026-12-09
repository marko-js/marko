# Render `{"label":"a","$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  pkma
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"label":"a","$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<em>
  qkma
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "pkma" => "qkma"
```

# Update assertText

# Update `{"label":"b","$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  rkmb
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "qkma" => "rkmb"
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
  rkmb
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
UPDATE: em::text " " => "rkmb"
```

# Update `{"label":"c","$global":{"brand":"s","serializedGlobals":["brand"]}}`
```html
<em>
  skmc
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "rkmb" => "skmc"
```

# Update assertText
