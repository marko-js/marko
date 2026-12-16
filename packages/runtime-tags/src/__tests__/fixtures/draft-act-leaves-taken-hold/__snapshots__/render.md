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
```
## Change
```
UPDATE: p::text "a" => "b"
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
```
## Change
```
UPDATE: p::text "b" => "c"
```

# Update
```js
(document.defaultView).settles[next]();
await new Promise(setImmediate);
```

# Update
```js
(document.defaultView).settles[next]();
await new Promise(setImmediate);
```
