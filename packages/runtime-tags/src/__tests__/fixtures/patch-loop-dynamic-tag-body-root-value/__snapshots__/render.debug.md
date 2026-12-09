# Render `{"on":false,"note":"a","rows":[{"id":1,"label":"x"}]}`
```html
<main>
  <div>
    <em>
      a x
    </em>
  </div>
</main>
```

# Update `{"on":true,"note":"b","rows":[{"id":1,"label":"y"},{"id":2,"label":"z"}]}`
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
REMOVE: main > div
INSERT: main > button:nth-of-type(1)
INSERT: main > em:nth-of-type(1)
UPDATE: main > em:nth-of-type(1)::text@0 "" => "b"
UPDATE: main > em:nth-of-type(1)::text@2 "" => "y"
INSERT: main > button:nth-of-type(2)
INSERT: main > em:nth-of-type(2)
UPDATE: main > em:nth-of-type(2)::text@0 "" => "b"
UPDATE: main > em:nth-of-type(2)::text@2 "" => "z"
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

# Update `{"on":true,"note":"c","rows":[{"id":1,"label":"w"}]}`
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    c w
  </em>
</main>
```
## Change
```
REMOVE: main > .toggle
REMOVE: main > em
UPDATE: main > em::text@0 "b" => "c"
UPDATE: main > em::text@2 "y" => "w"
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
</main>
```
## Change
```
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
    c w
  </em>
</main>
```
## Change
```
INSERT: main > em
UPDATE: main > em::text@0 "" => "c"
UPDATE: main > em::text@2 "" => "w"
```
