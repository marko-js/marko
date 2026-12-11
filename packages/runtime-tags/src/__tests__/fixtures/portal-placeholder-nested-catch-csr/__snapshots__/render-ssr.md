# Render
```html
<main>
  <button
    id="on"
  >
    toggle
  </button>
</main>
```

# Update
```js
document.getElementById("on").click();
```
```html
<main>
  <button
    id="on"
  >
    toggle
  </button>
</main>
```
## Change
```
UPDATE: body[class] null => "dark"
UPDATE: body[data-mode] null => "outer-ph"
```

# Update
```html
<main>
  <button
    id="on"
  >
    toggle
  </button>
</main>
```
## Change
```
INSERT: t > span::text("inner-caught")
```

# Update
```html
<main>
  <span
    class="caught"
  >
    inner-caught
  </span>
  <span
    class="outer"
  >
    outer
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "dark" => "dark"
UPDATE: body[data-mode] "outer-ph" => "inner"
UPDATE: body[data-mode] null => "inner"
REMOVE: main > #on
INSERT: .caught, .outer
INSERT: .outer::text("outer")
```
