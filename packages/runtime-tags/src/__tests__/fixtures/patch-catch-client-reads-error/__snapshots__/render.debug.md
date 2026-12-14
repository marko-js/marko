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
```html
<main>
  <b>
    SHOWN_message2
  </b>
  <button>
    log
  </button>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > button
INSERT: main > b, main > button
```
## Console
```
LOG "SHOWN_code2"
```

# Update
```js
container.querySelector("button").click();
```
## Console
```
LOG "SHOWN_message2"
```

# Update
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
## Change
```
REMOVE: main > b
REMOVE: main > button
INSERT: main > p:nth-of-type(1)
UPDATE: main > p:nth-of-type(1)::text " " => "ok"
INSERT: main > p:nth-of-type(2)
UPDATE: main > p:nth-of-type(2)::text " " => "ok"
```
