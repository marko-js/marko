# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    xp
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
    xq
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
UPDATE: div > em::text "xp" => "xq"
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
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<div>
  <em>
    xq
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
INSERT: div
UPDATE: div > em::text " " => "xq"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    xr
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
UPDATE: div > em::text "xq" => "xr"
```

# Update assertText
