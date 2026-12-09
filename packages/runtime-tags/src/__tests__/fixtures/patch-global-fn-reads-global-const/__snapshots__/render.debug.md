# Render `{"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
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

# Update `{"$global":{"brand":"q","unit":"km","serializedGlobals":["brand","unit"]}}`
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
```

# Update `{"$global":{"brand":"r","unit":"km","serializedGlobals":["brand","unit"]}}`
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
