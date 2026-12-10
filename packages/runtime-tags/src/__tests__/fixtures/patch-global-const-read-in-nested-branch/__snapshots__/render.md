# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  p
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
  q
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "p" => "q"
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
  q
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
UPDATE: em::text " " => "q"
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  r
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text "q" => "r"
```

# Update assertText
