# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  other km
</em>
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
REMOVE: em
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "qkm"
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "qkm"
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
INSERT: em:nth-of-type(1), em:nth-of-type(2)
UPDATE: em:nth-of-type(1)::text " " => "qkm"
UPDATE: em:nth-of-type(2)::text " " => "qkm"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  other km
</em>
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
REMOVE: em
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "other km"
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "other km"
```

# Update assertText
