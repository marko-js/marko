# Render `{"items":["a","b"]}`
```html
<main>
  <button>
    +
  </button>
</main>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <p>
    a
  </p>
  <p>
    b
  </p>
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > p:nth-of-type(1)
INSERT: main > p:nth-of-type(2)
```

# Update `{"items":["a","b","c"]}`
```html
<main>
  <p>
    a
  </p>
  <p>
    b
  </p>
  <p>
    c
  </p>
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > p:nth-of-type(3)
```

# Update `{"items":["z"]}`
```html
<main>
  <p>
    z
  </p>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > p
REMOVE: main > p
UPDATE: main > p::text "a" => "z"
```
