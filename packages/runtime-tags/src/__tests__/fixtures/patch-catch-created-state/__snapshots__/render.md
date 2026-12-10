# Render
```html
<main>
  <p>
    ok
  </p>
</main>
```

# Update `{"error":{}}`
```html
<main>
  <button>
    SHOWN_message
  </button>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > button
```

# Update
```js
container.querySelector("button").click();
```
```html
<main>
  <button>
    SHOWN_message!
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "SHOWN_message" => "SHOWN_message!"
```

# Update
```js
container.querySelector("button").click();
```
```html
<main>
  <button>
    SHOWN_message!!
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "SHOWN_message!" => "SHOWN_message!!"
```
