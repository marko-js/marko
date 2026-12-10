# Render
```html
<main>
  loading main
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
  loading modal
</div>
```

# Update
```html
<main>
  loading main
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
  <span
    class="res"
  >
    loaded
  </span>
</div>
```
## Change
```
REMOVE: .modal::text("loading modal")
INSERT: .res
INSERT: .res::text("loaded")
```

# Update
```html
<main>
  <p
    class="main-res"
  >
    main-done
  </p>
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
  <span
    class="res"
  >
    loaded
  </span>
</div>
```
## Change
```
REMOVE: main::text("loading main")
INSERT: .main-res
INSERT: .main-res::text("main-done")
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <p
    class="main-res"
  >
    main-done
  </p>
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
  <span
    class="res"
  >
    loaded
  </span>
</div>
```
## Change
```
UPDATE: .inc::text "0" => "1"
```
