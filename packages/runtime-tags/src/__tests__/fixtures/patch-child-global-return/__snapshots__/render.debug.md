# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<em>
  p
</em>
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
UPDATE: em:nth-of-type(1)::text "p" => "q"
UPDATE: em:nth-of-type(2)::text "p" => "q"
```

# Update assertText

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
INSERT: em:nth-of-type(2)
```

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  r
</em>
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
UPDATE: em:nth-of-type(1)::text "q" => "r"
UPDATE: em:nth-of-type(2)::text "q" => "r"
```

# Update assertText
