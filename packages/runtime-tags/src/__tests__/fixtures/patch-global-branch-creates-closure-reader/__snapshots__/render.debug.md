# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  other km
</em>
<button
  class="toggle"
>
  toggle
</button>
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
REMOVE: em
INSERT: em
UPDATE: em::text " " => "qkm"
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
  other km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
INSERT: em
UPDATE: em::text " " => "other km"
```

# Update assertText
