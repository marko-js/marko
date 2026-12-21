# Render `{"html":"<b>a</b>"}`
```html
<main>
  <div>
    <b>
      a
    </b>
  </div>
  <button>
    +
  </button>
</main>
```

# Update `{"html":"<i>b</i> c"}`
```html
<main>
  <div>
    <i>
      b
    </i>
     c
  </div>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > div > b
INSERT: main > div > i, main > div::text(" c")
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <div>
    <i>
      b
    </i>
     c
  </div>
  <p>
    <i>
      b
    </i>
     c
  </p>
  <button>
    +
  </button>
</main>
```
## Change
```
INSERT: main > p
REMOVE: main > p::text(" ")
INSERT: main > p > i, main > p::text(" c")
```

# Update `{"html":"<b>d</b>"}`
```html
<main>
  <div>
    <b>
      d
    </b>
  </div>
  <p>
    <b>
      d
    </b>
  </p>
  <button>
    +
  </button>
</main>
```
## Change
```
REMOVE: main > div > i
REMOVE: main > div::text(" c")
INSERT: main > div > b
REMOVE: main > p > i
REMOVE: main > p::text(" c")
INSERT: main > p > b
```
