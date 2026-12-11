# Render
```html
<main>
  <button
    id="flip"
  >
    0
  </button>
</main>
```

# Update
```js
document.getElementById("flip").click();
```
```html
<main>
  <button
    id="flip"
  >
    1
  </button>
</main>
```
## Change
```
UPDATE: body[class] "dark" => "dark flipped"
UPDATE: body[data-mode] "even" => "odd"
UPDATE: #flip::text "0" => "1"
```

# Update
```html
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
UPDATE: body[class] "dark flipped" => "dark"
UPDATE: body[class] "flipped" => "dark"
UPDATE: body[data-mode] "odd" => "ready"
UPDATE: body[data-mode] null => "ready"
REMOVE: main > #flip
INSERT: main > span
INSERT: main > span::text("ready")
```
