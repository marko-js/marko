# Render
```html
<p>
  a
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  typed
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "a" => "typed"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  b
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "typed" => "b"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  c
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "b" => "c"
```

# Update
```js
(document.defaultView).settles[index][how](new Error("refused"));
await new Promise(setImmediate);
```

# Update
```js
(document.defaultView).settles[index][how](new Error("refused"));
await new Promise(setImmediate);
```
```html
<p>
  b
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "c" => "b"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  typed
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "b" => "typed"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  b
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "typed" => "b"
```

# Update
```js
(document.defaultView).settles[index][how](new Error("refused"));
await new Promise(setImmediate);
```
```html
<p>
  typed
</p>
<button>
  b
</button>
<button>
  c
</button>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "b" => "typed"
```
