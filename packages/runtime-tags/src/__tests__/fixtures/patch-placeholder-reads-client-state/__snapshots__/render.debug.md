# Render `{"promise":{"value":"hi"}}`
```html
<main>
  <p>
    loading
  </p>
  <button>
    0
  </button>
</main>
```

# Update
```js
document.querySelector("button").click();
```
```html
<main
  data-ph="1"
>
  <p>
    loading
  </p>
  <b>
    ph 1
  </b>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main[data-ph] null => "1"
INSERT: main > b
UPDATE: main > b::text@3 "" => "1"
UPDATE: main > button::text "0" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main
  data-ph="1"
>
  <p>
    loading
  </p>
  <b>
    ph 2
  </b>
  <button>
    2
  </button>
</main>
```
## Change
```
UPDATE: main > b::text@3 "1" => "2"
UPDATE: main > button::text "1" => "2"
```

# Update
```html
<main
  data-ph="1"
>
  <em>
    hi
  </em>
  <button>
    2
  </button>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > p
INSERT: main > em
INSERT: main > em::text("hi")
```
