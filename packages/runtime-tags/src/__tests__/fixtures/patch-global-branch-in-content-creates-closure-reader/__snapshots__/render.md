# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    other km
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
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div > em
INSERT: div > em
UPDATE: div > em::text " " => "qkm"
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
INSERT: div
UPDATE: div > em::text " " => "qkm"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<div>
  <em>
    other km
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
REMOVE: div > em
INSERT: div > em
UPDATE: div > em::text " " => "other km"
```

# Update assertText
