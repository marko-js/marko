# Render `{"$global":{"brand":"p","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  pkm
</em>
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
UPDATE: em:nth-of-type(1)::text "pkm" => "qkm"
UPDATE: em:nth-of-type(2)::text "pkm" => "qkm"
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

# Update `{"$global":{"brand":"r","unit":"km","serializedGlobals":["brand","unit"]}}`
```html
<em>
  rkm
</em>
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
UPDATE: em:nth-of-type(1)::text "qkm" => "rkm"
UPDATE: em:nth-of-type(2)::text "qkm" => "rkm"
```

# Update assertText
