# Render
```html
<p>
  idle
</p>
<a
  href="/next"
>
  link
</a>
<form
  action="/next"
>
  <button>
    submit
  </button>
</form>
```

# Update
```js
document.querySelector(selector).click();
await new Promise(document.defaultView.requestAnimationFrame);
// Its end rendered in a microtask of the frame's task, before the trailing flush.
await Promise.resolve();
assert.equal(document.querySelector("p").textContent, "idle");
```
```html
<p>
  idle
</p>
<a
  href="/next"
>
  link
</a>
<form
  action="/next"
>
  <button>
    submit
  </button>
</form>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

# Update
```js
document.querySelector(selector).click();
await new Promise(document.defaultView.requestAnimationFrame);
// Its end rendered in a microtask of the frame's task, before the trailing flush.
await Promise.resolve();
assert.equal(document.querySelector("p").textContent, "idle");
```
```html
<p>
  idle
</p>
<a
  href="/next"
>
  link
</a>
<form
  action="/next"
>
  <button>
    submit
  </button>
</form>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```
