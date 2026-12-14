# Render `{"on":false,"note":"a","v":{"value":"x"}}`
```html
<main />
```

# Update
```html
<main>
  <div>
    <em>
      a x
    </em>
  </div>
  <div>
    <b>
      a
    </b>
  </div>
</main>
```
## Change
```
INSERT: main > div:nth-of-type(1)
INSERT: main > div:nth-of-type(1) > em
INSERT: main > div:nth-of-type(1) > em::text("a")
INSERT: main > div:nth-of-type(1) > em::text(" ")
INSERT: main > div:nth-of-type(1) > em::text("x")
INSERT: main > div:nth-of-type(2)
INSERT: main > div:nth-of-type(2) > b
INSERT: main > div:nth-of-type(2) > b::text("a")
```

# Update `{"on":true,"note":"b","v":{"value":"y"}}`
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
  <b>
    b
  </b>
</main>
```
## Change
```
REMOVE: main > div
REMOVE: main > div
INSERT: main > button:nth-of-type(1)
INSERT: main > em
UPDATE: main > em::text@0 "" => "b"
UPDATE: main > em::text@2 "" => "y"
INSERT: main > button:nth-of-type(2)
INSERT: main > b
UPDATE: main > b::text " " => "b"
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
REMOVE: main > b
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
  <b>
    b
  </b>
</main>
```
## Change
```
INSERT: main > em
UPDATE: main > em::text@0 "" => "b"
UPDATE: main > em::text@2 "" => "y"
INSERT: main > b
UPDATE: main > b::text " " => "b"
```

# Update `{"on":false,"note":"c","v":{"value":"z"}}`
```html
<main>
  <div>
    <em>
      c z
    </em>
  </div>
  <div>
    <b>
      c
    </b>
  </div>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > button
REMOVE: main > button
REMOVE: main > em
INSERT: main > div:nth-of-type(1)
UPDATE: main > div:nth-of-type(1) > em::text@0 "" => "c"
UPDATE: main > div:nth-of-type(1) > em::text@2 "" => "z"
INSERT: main > div:nth-of-type(2)
UPDATE: main > div:nth-of-type(2) > b::text " " => "c"
```
