# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  pkm1
</em>
<button
  class="toggle"
>
  +
</button>
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  pkm2
</em>
<button
  class="toggle"
>
  +
</button>
```
## Change
```
UPDATE: em::text "pkm1" => "pkm2"
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<em>
  qkm2
</em>
<button
  class="toggle"
>
  +
</button>
```
## Change
```
UPDATE: em::text "pkm2" => "qkm2"
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  qkm3
</em>
<button
  class="toggle"
>
  +
</button>
```
## Change
```
UPDATE: em::text "qkm2" => "qkm3"
```
