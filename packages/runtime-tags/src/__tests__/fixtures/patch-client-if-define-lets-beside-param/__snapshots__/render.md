# Render `{"o":"o","a":"A"}`
```html
<b>
  ooA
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

# Update `{"o":"o","a":"B"}`
```html
<b>
  ooB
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
UPDATE: b::text "ooA" => "ooB"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<b>
  XYB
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
UPDATE: b::text "ooB" => "XYB"
```

# Update `{"o":"p","a":"C"}`
```html
<b>
  XYC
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
UPDATE: b::text "XYB" => "XYC"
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
  ppC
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
UPDATE: b::text " " => "ppC"
```

# Update `{"o":"q","a":"D"}`
```html
<b>
  ppD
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
UPDATE: b::text "ppC" => "ppD"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<b>
  XYD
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
UPDATE: b::text "ppD" => "XYD"
```
