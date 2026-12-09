# Render `{"$global":{"unit":"km","serializedGlobals":["unit"]}}`
```html
<em>
  km
</em>
<em>
  km
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"$global":{"unit":"mi","serializedGlobals":["unit"]}}`
```html
<em>
  mi
</em>
<em>
  mi
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "km" => "mi"
UPDATE: em:nth-of-type(2)::text "km" => "mi"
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
  mi
</em>
<em>
  mi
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
UPDATE: em:nth-of-type(1)::text " " => "mi"
UPDATE: em:nth-of-type(2)::text " " => "mi"
```

# Update `{"$global":{"unit":"nm","serializedGlobals":["unit"]}}`
```html
<em>
  nm
</em>
<em>
  nm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "mi" => "nm"
UPDATE: em:nth-of-type(2)::text "mi" => "nm"
```

# Update assertText
