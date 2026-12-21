# Render `{"content":"div"}`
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
```html
<main>
  <div />
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > div
```

# Update `{"content":"span"}`
```html
<main>
  <span />
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > div
INSERT: main > span
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > span
```

# Update `{"content":"em"}`

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <em />
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > em
```
