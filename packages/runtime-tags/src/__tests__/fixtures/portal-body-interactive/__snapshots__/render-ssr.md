# Render
```html
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
<footer>
  end
</footer>
<div
  class="modal"
>
  <button
    class="inc"
  >
    0
  </button>
</div>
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
</main>
<footer>
  end
</footer>
<div
  class="modal"
>
  <button
    class="inc"
  >
    1
  </button>
</div>
```
## Change
```
UPDATE: .inc::text "0" => "1"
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
</main>
<footer>
  end
</footer>
```
## Change
```
UPDATE: body[class] "modal-open" => ""
REMOVE: div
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
</main>
<footer>
  end
</footer>
<div
  class="modal"
>
  <button
    class="inc"
  >
    1
  </button>
</div>
```
## Change
```
UPDATE: body[class] "" => "modal-open"
INSERT: .modal
UPDATE: .inc::text " " => "1"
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
</main>
<footer>
  end
</footer>
<div
  class="modal"
>
  <button
    class="inc"
  >
    2
  </button>
</div>
```
## Change
```
UPDATE: .inc::text "1" => "2"
```
