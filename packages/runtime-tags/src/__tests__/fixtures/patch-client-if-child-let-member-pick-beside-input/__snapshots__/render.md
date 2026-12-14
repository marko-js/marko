# Render `{"a":"A","o":{"k":"k","v":true}}`
```html
<b>
  kA
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"a":"B","o":{"k":"k","v":true}}`
```html
<b>
  kB
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: b::text "kA" => "kB"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<b>
  xB
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: b::text "kB" => "xB"
```

# Update `{"a":"C","o":{"k":"j","v":true}}`
```html
<b>
  xC
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: b::text "xB" => "xC"
```

# Update
```js
document.querySelector(selector).click();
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
REMOVE: b
REMOVE: button
```

# Update
```js
document.querySelector(selector).click();
```
```html
<b>
  jC
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: b, .flip
UPDATE: b::text " " => "jC"
```

# Update `{"a":"D","o":{"k":"l","v":true}}`
```html
<b>
  jD
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: b::text "jC" => "jD"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<b>
  xD
</b>
<button
  class="flip"
>
  flip
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: b::text "jD" => "xD"
```
