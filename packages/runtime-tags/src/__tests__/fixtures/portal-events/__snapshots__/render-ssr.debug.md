# Render
```html
<main>
  <p
    class="counts"
  >
    0:0
  </p>
  <button
    class="hit"
  >
    hit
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
document.querySelector(sel).click();
```
```html
<main>
  <p
    class="counts"
  >
    1:1
  </p>
  <button
    class="hit"
  >
    hit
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
UPDATE: .counts::text@0 "0" => "1"
UPDATE: .counts::text@2 "0" => "1"
```

# Update
```js
document.querySelector(sel).click();
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <p
    class="counts"
  >
    2:1
  </p>
  <button
    class="hit"
  >
    hit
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
UPDATE: .counts::text@0 "1" => "2"
```

# Update
```js
document.querySelector(sel).click();
```

# Update
```js
document.querySelector(sel).click();
```
```html
<main>
  <p
    class="counts"
  >
    3:2
  </p>
  <button
    class="hit"
  >
    hit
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
UPDATE: .counts::text@0 "2" => "3"
UPDATE: .counts::text@2 "1" => "2"
```
