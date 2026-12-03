# Render
```html
<aside>
  <button
    class="count"
  >
    0
  </button>
</aside>
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
```

# Update
```js
document.querySelector(".count").click();
```
```html
<aside>
  <button
    class="count"
  >
    1
  </button>
</aside>
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: .count::text "0" => "1"
```

# Update
```js
document.querySelector(".toggle").click();
```

# Update
```js
document.querySelector(".count").click();
```
```html
<aside>
  <button
    class="count"
  >
    2
  </button>
</aside>
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: .count::text "1" => "2"
```

# Update
```js
document.querySelector(".toggle").click();
```

# Update
```js
document.querySelector(".count").click();
```
```html
<aside>
  <button
    class="count"
  >
    3
  </button>
</aside>
<main>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: .count::text "2" => "3"
```
