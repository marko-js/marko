# Render
```html
<main>
  <button
    id="toggle"
  >
    Toggle
  </button>
</main>
<div
  class="modal"
/>
```

# Update
```html
<main>
  <button
    id="toggle"
  >
    Toggle
  </button>
</main>
<div
  class="modal"
>
  <span
    class="res"
  >
    loaded
  </span>
</div>
```
## Change
```
INSERT: .res
INSERT: .res::text("loaded")
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<main>
  <button
    id="toggle"
  >
    Toggle
  </button>
</main>
```
## Change
```
REMOVE: div
```
