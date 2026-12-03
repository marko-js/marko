# Render
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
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
    class="other"
  >
    other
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
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
  </button>
</main>
```
## Change
```
INSERT: .toasts
REMOVE: main::text("loading...")
INSERT: .a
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
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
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
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
  </button>
</main>
```
## Change
```
REMOVE: main > button
```

# Update
```js
document.querySelector(".other").click();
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
    class="b"
  >
    b
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
  </button>
</main>
```
## Change
```
INSERT: .b
```

# Update
```js
document.querySelector(".b").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
  <p>
    b
  </p>
</output>
<main>
  <button
    class="b"
  >
    b
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="other"
  >
    other
  </button>
</main>
```
## Change
```
INSERT: .toasts > p:nth-of-type(2)
```
