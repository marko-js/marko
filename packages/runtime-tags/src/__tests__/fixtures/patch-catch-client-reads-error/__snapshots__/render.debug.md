# Render
```html
<main>
  <p>
    ok
  </p>
  <p>
    ok
  </p>
</main>
```

# Update `{"error":{}}`
```html
<main>
  <b>
    SHOWN_message1
  </b>
  <button>
    log
  </button>
</main>
```
## Change
```
REMOVE: main > p
REMOVE: main > p
INSERT: main > b, main > button
```
## Console
```
LOG "SHOWN_code1"
```

# Update
```js
container.querySelector("button").click();
```
## Console
```
LOG "SHOWN_message1"
```

# Update `{"error":{}}`

# Update
```js
container.querySelector("button").click();
```
## Console
```
LOG "SHOWN_message1"
```
