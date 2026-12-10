# Render `{"title":"Store","show":true}`
```html
<main>
  <h1>
    Store
  </h1>
  <p>
    a hit 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
  <p>
    b hit 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
</main>
```

# Update `{"title":"Store!","show":false}`
```html
<main>
  <h1>
    Store!
  </h1>
  <p>
    a hit 0
  </p>
  <p>
    b hit 0
  </p>
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > button
REMOVE: main > span
REMOVE: main > span
UPDATE: main > h1::text "Store" => "Store!"
```

# Update `{"title":"Store!","show":true}`
```html
<main>
  <h1>
    Store!
  </h1>
  <p>
    a hit 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
  <p>
    b hit 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > span:nth-of-type(1), main > button:nth-of-type(1)
INSERT: main > span:nth-of-type(2), main > button:nth-of-type(2)
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <h1>
    Store!
  </h1>
  <p>
    a hit 1
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
  <p>
    b hit 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
</main>
```
## Change
```
UPDATE: main > p:nth-of-type(1)::text@6 "0" => "1"
```
