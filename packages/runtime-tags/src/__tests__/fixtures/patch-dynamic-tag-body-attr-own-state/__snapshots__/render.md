# Render `{"on":false,"note":"a"}`
```html
<main>
  <span>
    <em>
      a
    </em>
  </span>
</main>
```

# Update `{"on":true,"note":"b"}`
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b
  </em>
</main>
```
## Change
```
REMOVE: main > span
INSERT: .toggle
INSERT: main > em
UPDATE: main > em::text " " => "b"
```

# Update
```js
document.querySelector(".toggle").click();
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
document.querySelector(".toggle").click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    b
  </em>
</main>
```
## Change
```
INSERT: main > em
UPDATE: main > em::text " " => "b"
```

# Update `{"on":true,"note":"c"}`
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    c
  </em>
</main>
```
## Change
```
UPDATE: main > em::text "b" => "c"
```

# Update
```js
document.querySelector(".toggle").click();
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

# Update `{"on":true,"note":"d"}`

# Update
```js
document.querySelector(".toggle").click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    d
  </em>
</main>
```
## Change
```
INSERT: main > em
UPDATE: main > em::text " " => "d"
```

# Update showsLatestNote
