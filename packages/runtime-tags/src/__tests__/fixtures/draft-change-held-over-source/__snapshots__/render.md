# Render
```html
<p>
  1 0
</p>
<button>
  act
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
  .find((button) => button.textContent === text) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  6 6
</p>
<button>
  act
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text@0 "1" => "6"
UPDATE: p::text@2 "0" => "6"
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

# Update
```js
(document.defaultView).settle();
await new Promise(setImmediate);
```
```html
<p>
  2 6
</p>
<button>
  act
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text@0 "6" => "2"
```
