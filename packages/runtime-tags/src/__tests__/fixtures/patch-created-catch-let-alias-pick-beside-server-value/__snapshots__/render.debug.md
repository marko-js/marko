# Render `{"a":"A","o":{"k":"k","v":true}}`
```html
<main>
  <p>
    ok
  </p>
</main>
```

# Update `{"error":{},"a":"A","o":{"k":"k","v":true}}`
```html
<main>
  <b>
    kA
  </b>
  <button>
    flip
  </button>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > b, main > button
UPDATE: main > b::text " " => "kA"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <b>
    xA
  </b>
  <button>
    flip
  </button>
</main>
```
## Change
```
UPDATE: main > b::text "kA" => "xA"
```

# Update `{"error":{},"a":"B","o":{"k":"j","v":true}}`
```html
<main>
  <b>
    jB
  </b>
  <button>
    flip
  </button>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > button
INSERT: main > b, main > button
UPDATE: main > b::text " " => "jB"
```
