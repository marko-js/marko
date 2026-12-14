# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    pkm
  </em>
</div>
<div>
  <em>
    pkm
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    qkm
  </em>
</div>
<div>
  <em>
    qkm
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div:nth-of-type(1) > em::text "pkm" => "qkm"
UPDATE: div:nth-of-type(2) > em::text "pkm" => "qkm"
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
REMOVE: div
REMOVE: div
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<div>
  <em>
    qkm
  </em>
</div>
<div>
  <em>
    qkm
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div:nth-of-type(1), div:nth-of-type(2)
UPDATE: div:nth-of-type(1) > em::text " " => "qkm"
UPDATE: div:nth-of-type(2) > em::text " " => "qkm"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    rkm
  </em>
</div>
<div>
  <em>
    rkm
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div:nth-of-type(1) > em::text "qkm" => "rkm"
UPDATE: div:nth-of-type(2) > em::text "qkm" => "rkm"
```

# Update assertText
