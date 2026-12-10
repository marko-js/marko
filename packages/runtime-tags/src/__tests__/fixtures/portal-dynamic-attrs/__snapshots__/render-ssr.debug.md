# Render
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="color"
  >
    color
  </button>
  <button
    class="cls"
  >
    cls
  </button>
</main>
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="color"
  >
    color
  </button>
  <button
    class="cls"
  >
    cls
  </button>
</main>
```
## Change
```
UPDATE: .dark[style] "--brand: red;" => "--brand: blue;"
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="color"
  >
    color
  </button>
  <button
    class="cls"
  >
    cls
  </button>
</main>
```
## Change
```
UPDATE: body[class] "modal-open extra" => "modal-open other"
UPDATE: body[class] "modal-open" => "modal-open other"
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="color"
  >
    color
  </button>
  <button
    class="cls"
  >
    cls
  </button>
</main>
```
## Change
```
UPDATE: #document > html[class] "dark" => ""
UPDATE: #document > html[data-mode] "on" => null
UPDATE: body[class] "modal-open other" => ""
UPDATE: body[class] "other" => ""
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
  <button
    class="color"
  >
    color
  </button>
  <button
    class="cls"
  >
    cls
  </button>
</main>
```
## Change
```
UPDATE: .dark[class] "" => "dark"
UPDATE: .dark[data-mode] null => "on"
UPDATE: body[class] "" => "modal-open other"
UPDATE: body[class] "modal-open" => "modal-open other"
```
