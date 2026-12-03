# Render
```html
<p>
  source 1
</p>
<a
  href="/next"
>
  go
</a>
<button>
  type
</button>
<button>
  source
</button>
```

# Update
```js
[...document.querySelectorAll("a, button")]
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  guess
</p>
<a
  href="/next"
>
  go
</a>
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
[...document.querySelectorAll("a, button")]
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  typed
</p>
<a
  href="/next"
>
  go
</a>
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
[...document.querySelectorAll("a, button")]
  .find((el) => el.textContent === selector) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
```
