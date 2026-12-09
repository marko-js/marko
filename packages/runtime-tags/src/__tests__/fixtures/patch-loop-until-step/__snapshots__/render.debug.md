# Render `{"step":1}`
```html
<main>
  <span>
    0
  </span>
  <span>
    1
  </span>
  <span>
    2
  </span>
  <span>
    3
  </span>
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
  <span>
    0
  </span>
  <span>
    1
  </span>
  <span>
    2
  </span>
  <span>
    3
  </span>
  <span>
    4
  </span>
  <span>
    5
  </span>
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > span:nth-of-type(5)
INSERT: main > span:nth-of-type(6)
```

# Update `{"step":2}`
```html
<main>
  <span>
    0
  </span>
  <span>
    2
  </span>
  <span>
    4
  </span>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > span
REMOVE: main > span
REMOVE: main > span
```

# Update `{"step":3}`
```html
<main>
  <span>
    0
  </span>
  <span>
    3
  </span>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > span
REMOVE: main > span
INSERT: main > span:nth-of-type(2)
```
