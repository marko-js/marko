# Render
```html
<p>
  a idle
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
  b pending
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
UPDATE: p::text@0 "a" => "b"
UPDATE: p::text@2 "idle" => "pending"
```

# Update
```js
const { settle } = document.defaultView;
settle[how](new Error("refused"));
await new Promise(setImmediate);
```
```html
<p>
  b idle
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
UPDATE: p::text@2 "pending" => "idle"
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
  c pending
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
UPDATE: p::text@0 "b" => "c"
UPDATE: p::text@2 "idle" => "pending"
```

# Update
```js
const { settle } = document.defaultView;
settle[how](new Error("refused"));
await new Promise(setImmediate);
```
```html
<p>
  b idle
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
UPDATE: p::text@0 "c" => "b"
UPDATE: p::text@2 "pending" => "idle"
```
