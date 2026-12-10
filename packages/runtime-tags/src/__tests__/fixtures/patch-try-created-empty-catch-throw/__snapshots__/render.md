# Render `{"show":false,"promise":{}}`
```html
<main />
```

# Update `{"show":true,"promise":{}}`
```html
<main>
  <em>
    b
  </em>
  <button>
    ok
  </button>
</main>
```
## Change
```
INSERT: main > em
INSERT: main > button
```

# Update
```js
container.querySelector("button").click();
```
```html
<main />
```
## Change
```
REMOVE: main > button
REMOVE: main > em
```
