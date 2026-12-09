# Render `{"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  toggle
</button>
<em>
  p0
</em>
<em>
  p1
</em>
<em>
  p0
</em>
<em>
  p1
</em>
```

# Update `{"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  toggle
</button>
<em>
  q0
</em>
<em>
  q1
</em>
<em>
  q0
</em>
<em>
  q1
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "p0" => "q0"
UPDATE: em:nth-of-type(2)::text "p1" => "q1"
UPDATE: em:nth-of-type(3)::text "p0" => "q0"
UPDATE: em:nth-of-type(4)::text "p1" => "q1"
```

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
<em>
  q0
</em>
<em>
  q1
</em>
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
<button
  class="toggle"
>
  toggle
</button>
<em>
  q0
</em>
<em>
  q1
</em>
<em>
  q0
</em>
<em>
  q1
</em>
```
## Change
```
INSERT: em:nth-of-type(3), em:nth-of-type(4)
```

# Update assertText

# Update `{"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<button
  class="toggle"
>
  toggle
</button>
<em>
  r0
</em>
<em>
  r1
</em>
<em>
  r0
</em>
<em>
  r1
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "q0" => "r0"
UPDATE: em:nth-of-type(2)::text "q1" => "r1"
UPDATE: em:nth-of-type(3)::text "q0" => "r0"
UPDATE: em:nth-of-type(4)::text "q1" => "r1"
```

# Update assertText
