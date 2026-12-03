# Render `{"label":"a","fail":true}`
```html
<main>
  Unavailable
  <button>
    Toggle
  </button>
</main>
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <button>
    Toggle
  </button>
</main>
```
## Change
```
REMOVE: main::text("Unavailable")
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  Unavailable
  <button>
    Toggle
  </button>
</main>
```
## Change
```
INSERT: main > p
REMOVE: main > p
INSERT: main::text("Unavailable")
UPDATE: p::text "" => "a"
```
