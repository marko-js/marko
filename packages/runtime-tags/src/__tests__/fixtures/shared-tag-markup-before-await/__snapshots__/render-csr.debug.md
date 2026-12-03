# Render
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
    class="b"
  >
    b
  </button>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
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
  <span>
    late
  </span>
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
</main>
```
## Change
```
INSERT: main > span
UPDATE: main > span::text " " => "late"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<output
  class="toasts"
/>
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
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > span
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
</main>
```
## Change
```
INSERT: .toasts > p
```
