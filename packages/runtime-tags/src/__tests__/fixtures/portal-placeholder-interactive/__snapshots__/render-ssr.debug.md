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
UPDATE: body[class] "" => "odd"
UPDATE: body[class] "even" => "odd"
UPDATE: #flip::text "0" => "1"
```

# Update
```html
<main>
  <span>
    done
  </span>
</main>
```
## Change
```
UPDATE: body[class] "odd" => ""
UPDATE: body[class] "odd" => ""
REMOVE: main > #flip
INSERT: main > span
INSERT: main > span::text("done")
```
