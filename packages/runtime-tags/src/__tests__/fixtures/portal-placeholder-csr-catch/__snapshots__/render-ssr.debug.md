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
UPDATE: body[data-mode] null => "ph"
```

# Update
```html
<main>
  <span>
    caught
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "dark" => "dark"
UPDATE: body[data-mode] "ph" => "err"
UPDATE: body[data-mode] null => "err"
REMOVE: main > #on
INSERT: main > span
INSERT: main > span::text("caught")
```
