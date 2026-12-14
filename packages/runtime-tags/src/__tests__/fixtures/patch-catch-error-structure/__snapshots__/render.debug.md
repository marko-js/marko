# Render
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

# Update `{"error":{"status":404,"items":["SHOWN_x","SHOWN_y"]}}`
```html
<main>
  <b>
    missing SHOWN_a
  </b>
  <span>
    SHOWN_x
  </span>
  <span>
    SHOWN_y
  </span>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > b, main > span:nth-of-type(1), main > span:nth-of-type(2)
```
## Console
```
LOG "mounted"
```

# Update
```js
container.querySelector("button").click();
```
```html
<main>
  <b>
    missing SHOWN_a
  </b>
  <span>
    SHOWN_x
  </span>
  <span>
    SHOWN_y
  </span>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "0" => "1"
```

# Update `{"error":{"status":500,"items":["SHOWN_z"]}}`
```html
<main>
  <i>
    failed
  </i>
  <span>
    SHOWN_z
  </span>
  <button>
    1
  </button>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > span
REMOVE: main > span
INSERT: main > i, main > span
```
## Console
```
LOG "mounted"
```

# Update
```html
<main>
  <p>
    ok
  </p>
  <button>
    1
  </button>
</main>
```
## Change
```
REMOVE: main > i
REMOVE: main > span
INSERT: main > p
UPDATE: main > p::text " " => "ok"
```
