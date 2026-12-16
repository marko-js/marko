# Render
```html
<p>
  source 1
</p>
<button>
  go
</button>
<button>
  type
</button>
<button>
  source
</button>
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  guess
</p>
<button>
  go
</button>
<button>
  type
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text "source 1" => "guess"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  typed
</p>
<button>
  go
</button>
<button>
  type
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text "guess" => "typed"
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```

# Update
```js
(document.defaultView).settle();
await new Promise(setImmediate);
```
