# Render `{"wrap":false,"rows":[{"id":1,"label":"a"}]}`
```html
<div>
  <b>
    a
  </b>
</div>
```

# Update `{"wrap":true,"rows":[{"id":1,"label":"b"},{"id":2,"label":"c"}]}`
```html
<button
  class="toggle"
>
  toggle
</button>
<b>
  b
</b>
<button
  class="toggle"
>
  toggle
</button>
<b>
  c
</b>
```
## Change
```
REMOVE: div
INSERT: button:nth-of-type(1)
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "b"
INSERT: button:nth-of-type(2)
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "c"
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: b
REMOVE: b
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
<b>
  b
</b>
<button
  class="toggle"
>
  toggle
</button>
<b>
  c
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "b"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "c"
```

# Update `{"wrap":true,"rows":[{"id":1,"label":"d"},{"id":2,"label":"e"}]}`
```html
<button
  class="toggle"
>
  toggle
</button>
<b>
  d
</b>
<button
  class="toggle"
>
  toggle
</button>
<b>
  e
</b>
```
## Change
```
UPDATE: b:nth-of-type(1)::text "b" => "d"
UPDATE: b:nth-of-type(2)::text "c" => "e"
```
