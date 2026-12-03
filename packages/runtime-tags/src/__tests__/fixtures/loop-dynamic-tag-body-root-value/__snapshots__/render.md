# Render `{"on":true,"note":"b","rows":[{"id":1,"label":"y"},{"id":2,"label":"z"}]}`
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b y
  </em>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b z
  </em>
</main>
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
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
</main>
```
## Change
```
REMOVE: main > em
REMOVE: main > em
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b y
  </em>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b z
  </em>
</main>
```
## Change
```
INSERT: main > em:nth-of-type(1)
UPDATE: main > em:nth-of-type(1)::text@0 "" => "b"
UPDATE: main > em:nth-of-type(1)::text@2 "" => "y"
INSERT: main > em:nth-of-type(2)
UPDATE: main > em:nth-of-type(2)::text@0 "" => "b"
UPDATE: main > em:nth-of-type(2)::text@2 "" => "z"
```
