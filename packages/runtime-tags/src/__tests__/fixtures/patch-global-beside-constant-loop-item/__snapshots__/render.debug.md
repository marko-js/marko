# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  pkm
</em>
<em>
  pmi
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
  qmi
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "pkm" => "qkm"
UPDATE: em:nth-of-type(2)::text "pmi" => "qmi"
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
  qmi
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
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  rkm
</em>
<em>
  rmi
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "qkm" => "rkm"
UPDATE: em:nth-of-type(2)::text "qmi" => "rmi"
```

# Update assertText
