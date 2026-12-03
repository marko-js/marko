# Render
```html
<output
  class="toasts"
/>
<svg
  hidden=""
>
  <symbol
    id="dot"
    viewBox="0 0 2 2"
  >
    <circle
      cx="1"
      cy="1"
      r="1"
    />
  </symbol>
</svg>
<main>
  <svg
    class="icon"
  >
    <use
      href="#dot"
    />
  </svg>
  <button>
    save
  </button>
</main>
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  class="toasts"
>
  <p>
    saved
  </p>
</output>
<svg
  hidden=""
>
  <symbol
    id="dot"
    viewBox="0 0 2 2"
  >
    <circle
      cx="1"
      cy="1"
      r="1"
    />
  </symbol>
</svg>
<main>
  <svg
    class="icon"
  >
    <use
      href="#dot"
    />
  </svg>
  <button>
    save
  </button>
</main>
```
## Change
```
INSERT: .toasts > p
```
