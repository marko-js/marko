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
</main>
```
## Change
```
INSERT: .toasts > p:nth-of-type(2)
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
    b
  </p>
</output>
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
## Change
```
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
  <p>
    b
  </p>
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
INSERT: .toasts > p:nth-of-type(3)
```
