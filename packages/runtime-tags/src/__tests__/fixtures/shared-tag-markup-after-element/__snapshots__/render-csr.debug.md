# Render
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```

# Update
```html
<main>
  loading...
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: main::text("loading...")
```

# Update
```html
<output
  class="toasts"
/>
<main>
  <button
    class="a"
  >
    a
  </button>
  <button
    class="row-1"
  >
    1
  </button>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: .toasts
REMOVE: main::text("loading...")
INSERT: .a, .row-1, .row-2
```

# Update
```js
document.querySelector(".a").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
</output>
<main>
  <button
    class="a"
  >
    a
  </button>
  <button
    class="row-1"
  >
    1
  </button>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: .toasts > p
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
</output>
<main>
  <button
    class="row-1"
  >
    1
  </button>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
REMOVE: main > button
```

# Update
```js
document.querySelector("[class^=row]").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
  <p>
    row 1
  </p>
</output>
<main>
  <button
    class="row-1"
  >
    1
  </button>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: .toasts > p:nth-of-type(2)
```

# Update
```js
document.querySelector(".remove").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
  <p>
    row 1
  </p>
</output>
<main>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
REMOVE: main > .row-2
UPDATE: .row-2[class] "row-1" => "row-2"
UPDATE: .row-2::text "1" => "2"
```

# Update
```js
document.querySelector("[class^=row]").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
  <p>
    row 1
  </p>
  <p>
    row 2
  </p>
</output>
<main>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: .toasts > p:nth-of-type(3)
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
  <p>
    row 1
  </p>
  <p>
    row 2
  </p>
</output>
<main>
  <button
    class="a"
  >
    a
  </button>
  <button
    class="row-2"
  >
    2
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="remove"
  >
    remove
  </button>
</main>
```
## Change
```
INSERT: .a
```
