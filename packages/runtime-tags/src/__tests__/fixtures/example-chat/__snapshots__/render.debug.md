# Render
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
  />
  <button>
    Send
  </button>
</form>
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update
```js
const form = document.querySelector("form");
let sent;
form.addEventListener("submit", () => {
  sent = new document.defaultView.FormData(form).get("msg");
});
form.requestSubmit();
await Promise.resolve();
assert.equal(sent, "hello");
assert.equal(document.querySelector("button").disabled, false);
// The frame, then the scheduler's trailing task, where its act is classified.
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
  />
  <button
    disabled=""
  >
    Send
  </button>
</form>
```
## Change
```
UPDATE: form > button[disabled] null => ""
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
```
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="how"
  />
  <button>
    Send
  </button>
</form>
```
## Change
```
UPDATE: form > button[disabled] "" => null
```

# Update assertKeepsTyped
