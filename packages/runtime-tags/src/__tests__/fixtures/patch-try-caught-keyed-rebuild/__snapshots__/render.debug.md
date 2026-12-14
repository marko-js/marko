# Render `{"pages":[{"key":1,"title":"a"}]}`
```html
<main>
  <p>
    Shop a
  </p>
  <button>
    0
  </button>
</main>
```

# Update `{"pages":[{"key":1,"title":"b","fail":true}]}`
```html
<main>
  caught
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > p
INSERT: main::text("caught")
```

# Update `{"pages":[{"key":2,"title":"d"}]}`
```html
<main>
  <p>
    Shop d
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main::text("caught")
INSERT: main > p, main > button
```

# Update
```js
container.querySelector("button").click();
```
```html
<main>
  <p>
    Shop d
  </p>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "0" => "1"
```

# Update `{"pages":[{"key":3,"title":"e","fail":true}]}`
```html
<main>
  caught
</main>
```
## Change
```
REMOVE: main > :is(p, button)
INSERT: main::text("caught")
```

# Update `{"pages":[{"key":3,"title":"f","fail":true}]}`
```html
<main>
  caught
</main>
```
## Change
```
REMOVE: main::text("caught")
INSERT: main::text("caught")
```

# Update `{"pages":[{"key":3,"title":"g"}]}`
```html
<main>
  <p>
    Shop g
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main::text("caught")
INSERT: main > p, main > button
UPDATE: main > p::text@0 "" => "Shop"
UPDATE: main > p::text@5 "" => "g"
UPDATE: main > button::text " " => "0"
```
