# Render `{"title":"Store","outer":true,"inner":true}`
```html
<main>
  <h1>
    Store
  </h1>
  <button>
    +
  </button>
  <p>
    Seen 0
  </p>
</main>
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <h1>
    Store
  </h1>
  <button>
    +
  </button>
  <p>
    Seen 1
  </p>
</main>
```
## Change
```
UPDATE: main > p::text@5 "0" => "1"
```

# Update `{"title":"Store!","outer":true,"inner":false}`
```html
<main>
  <h1>
    Store!
  </h1>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > p
UPDATE: main > h1::text "Store" => "Store!"
```

# Update `{"title":"Store!","outer":true,"inner":true}`
```html
<main>
  <h1>
    Store!
  </h1>
  <button>
    +
  </button>
  <p>
    Seen 1
  </p>
</main>
```
## Change
```
INSERT: main > p
UPDATE: main > p::text@5 "" => "1"
```

# Update `{"title":"Store!","outer":false,"inner":true}`
```html
<main>
  <h1>
    Store!
  </h1>
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > p
```

# Update `{"title":"Store!","outer":true,"inner":true}`
```html
<main>
  <h1>
    Store!
  </h1>
  <button>
    +
  </button>
  <p>
    Seen 0
  </p>
</main>
```
## Change
```
INSERT: main > button, main > p
UPDATE: main > p::text@5 "" => "0"
```
