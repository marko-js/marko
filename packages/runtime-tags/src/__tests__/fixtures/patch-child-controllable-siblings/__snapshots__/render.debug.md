# Render `{"title":"Store","show":true}`
```html
<main>
  <h1>
    Store
  </h1>
  <p>
    First 0 Second 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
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
    First 0 Second 0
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
    First 0 Second 0
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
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
for (const button of document.querySelectorAll("button")) {
  button.click();
}
```
```html
<main>
  <h1>
    Store!
  </h1>
  <p>
    First 1 Second 2
  </p>
  <span>
    Seen 0
  </span>
  <button>
    +
  </button>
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
UPDATE: main > p::text@6 "0" => "1"
UPDATE: main > p::text@15 "0" => "2"
```
