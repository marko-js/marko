# Render `{"rows":[{"id":1,"card":true,"label":"a","p":{}},{"id":2,"card":false,"label":"b","p":{}}]}`
```html
<button
  class="toggle"
>
  toggle
</button>
<b>
  a x
</b>
<div>
  <b>
    b x
  </b>
</div>
```

# Update `{"rows":[{"id":1,"card":true,"label":"c","p":{"value":"y"}},{"id":2,"card":false,"label":"d","p":{"value":"y"}},{"id":3,"card":true,"label":"e","p":{"value":"y"}}]}`
```html
<button
  class="toggle"
>
  toggle
</button>
<b>
  c y
</b>
<div>
  <b>
    d y
  </b>
</div>
<button
  class="toggle"
>
  toggle
</button>
<b>
  e y
</b>
```
## Change
```
REMOVE: b
REMOVE: button
REMOVE: div
INSERT: button:nth-of-type(1), b:nth-of-type(1)
INSERT: div
INSERT: button:nth-of-type(2)
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@0 "" => "e"
UPDATE: b:nth-of-type(2)::text@2 "" => "y"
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
<div>
  <b>
    d y
  </b>
</div>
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
  c y
</b>
<div>
  <b>
    d y
  </b>
</div>
<button
  class="toggle"
>
  toggle
</button>
<b>
  e y
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text@0 "" => "c"
UPDATE: b:nth-of-type(1)::text@2 "" => "y"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@0 "" => "e"
UPDATE: b:nth-of-type(2)::text@2 "" => "y"
```
