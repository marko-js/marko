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

# Update `{"flash":{"values":{"msg":"hello"},"issues":{"msg":"too short"}}}`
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
  <p>
    too short
  </p>
</form>
```
## Change
```
UPDATE: form > button[disabled] null => ""
INSERT: form > p
```

# Update assertShown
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
  <p>
    too short
  </p>
</form>
```
## Change
```
UPDATE: form > button[disabled] "" => null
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
REMOVE: form > p
UPDATE: form > button[disabled] null => ""
```

# Update assertShown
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
## Change
```
UPDATE: form > button[disabled] "" => null
```
