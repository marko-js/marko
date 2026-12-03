# Render
```html
<a
  href="/next"
>
  idle
</a>
<form
  action="/save"
  method="POST"
>
  <button>
    save
  </button>
</form>
```

# Update
```js
document.querySelector(selector).click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  href="/next"
>
  going
</a>
<form
  action="/save"
  method="POST"
>
  <button>
    save
  </button>
</form>
```
## Change
```
UPDATE: a::text "idle" => "going"
```

# Update
```js
document.querySelector(selector).click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  href="/next"
>
  going
</a>
<form
  action="/save"
  method="POST"
>
  <button>
    saving
  </button>
</form>
```
## Change
```
UPDATE: form > button::text "save" => "saving"
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted }),
);
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted }),
);
```
```html
<a
  href="/next"
>
  idle
</a>
<form
  action="/save"
  method="POST"
>
  <button>
    save
  </button>
</form>
```
## Change
```
UPDATE: a::text "going" => "idle"
UPDATE: form > button::text "saving" => "save"
```
