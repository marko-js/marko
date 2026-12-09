# Render `{"on":false,"note":"a","v":{"value":"x"}}`
```html
<main>
  <section>
    <div>
      <em>
        a
      </em>
    </div>
  </section>
</main>
```

# Update
```html
<main>
  <section>
    <div>
      <em>
        a
      </em>
    </div>
  </section>
  <div>
    <em>
      a
    </em>
  </div>
</main>
```
## Change
```
INSERT: main > div
INSERT: main > div > em
INSERT: main > div > em::text("a")
```

# Update `{"on":true,"note":"b","v":{"value":"y"}}`
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
    <em>
      b
    </em>
  </section>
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
REMOVE: main > div
REMOVE: main > section > div
INSERT: main > section > button
INSERT: main > section > em
UPDATE: main > section > em::text " " => "b"
INSERT: main > button
INSERT: main > em
UPDATE: main > em::text " " => "b"
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
  </section>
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
REMOVE: main > section > em
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
    <em>
      b
    </em>
  </section>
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
INSERT: main > section > em
UPDATE: main > section > em::text " " => "b"
INSERT: main > em
UPDATE: main > em::text " " => "b"
```

# Update `{"on":true,"note":"c","v":{"value":"z"}}`
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
    <em>
      c
    </em>
  </section>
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
UPDATE: main > section > em::text "b" => "c"
UPDATE: main > em::text "b" => "c"
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
  </section>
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
REMOVE: main > section > em
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <section>
    <button
      class="toggle"
    >
      toggle
    </button>
    <em>
      c
    </em>
  </section>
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
INSERT: main > section > em
UPDATE: main > section > em::text " " => "c"
INSERT: main > em
UPDATE: main > em::text " " => "c"
```
