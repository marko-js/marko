# Render
```html
<div
  id="slot"
>
  <span
    class="ph-body"
  >
    spinner
  </span>
</div>
<main>
  <button
    id="toggle"
  >
    toggle
  </button>
</main>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  id="slot"
/>
<main>
  <button
    id="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: body[class] "dark" => ""
UPDATE: body[data-mode] "ph" => null
REMOVE: #slot > span
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  id="slot"
>
  <span
    class="ph-body"
  >
    spinner
  </span>
</div>
<main>
  <button
    id="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: body[class] "" => "dark"
UPDATE: body[data-mode] null => "ph"
INSERT: .ph-body
```

# Update
```html
<div
  id="slot"
/>
<main>
  <span>
    ready
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "dark" => "dark"
UPDATE: body[data-mode] "ph" => "ready"
UPDATE: body[data-mode] null => "ready"
REMOVE: #slot > span
REMOVE: main > #toggle
INSERT: main > span
INSERT: main > span::text("ready")
```
