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
INSERT: main > span::text("late")
INSERT: .b
INSERT: .b::text("b")
INSERT: .toggle
INSERT: .toggle::text("toggle")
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
