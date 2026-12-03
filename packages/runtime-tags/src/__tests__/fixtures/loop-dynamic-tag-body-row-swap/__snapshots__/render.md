# Render `{"wrap":true,"rows":[{"id":1,"label":"b"},{"id":2,"label":"c"}]}`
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
