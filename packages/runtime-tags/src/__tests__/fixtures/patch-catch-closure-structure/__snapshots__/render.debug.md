# Render `{"detail":"a"}`
```html
<main>
  <p>
    ok
  </p>
  <button>
    0
  </button>
</main>
```

# Update `{"error":{},"detail":"b"}`
```html
<main>
  <b>
    SHOWN_x
  </b>
  <i>
    b
  </i>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > b, main > i
```
## Console
```
LOG "detail" "b"
```

# Update
```js
container.querySelector("button").click();
```
```html
<main>
  <b>
    SHOWN_x
  </b>
  <i>
    b
  </i>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "0" => "1"
```

# Update `{"error":{},"detail":""}`
```html
<main>
  <b>
    SHOWN_x
  </b>
  <button>
    1
  </button>
</main>
```
## Change
```
REMOVE: main > i
```

# Update `{"error":{},"detail":"c"}`
```html
<main>
  <b>
    SHOWN_x
  </b>
  <i>
    c
  </i>
  <button>
    1
  </button>
</main>
```
## Change
```
INSERT: main > i
UPDATE: main > i::text " " => "c"
```
## Console
```
LOG "detail" "c"
```
