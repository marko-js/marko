# Render `{"start":true}`
```html
<main>
  <p>
    ok
  </p>
</main>
```

# Update `{"error":{},"start":true}`
```html
<main>
  <b>
    two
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
UPDATE: main > b::text " " => "two"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <b>
    one
  </b>
  <button>
    flip
  </button>
</main>
```
## Change
```
UPDATE: main > b::text "two" => "one"
```

# Update `{"error":{},"start":false}`
```html
<main>
  <b>
    one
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
UPDATE: main > b::text " " => "one"
```
