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
// The frame, where its act ends unclaimed, then the scheduler's trailing task.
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
    value="hello"
  />
  <button>
    Send
  </button>
</form>
```
## Change
```
UPDATE: form > button[disabled] "" => null
UPDATE: form > button[disabled] null => null
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update assertKeepsTyped
