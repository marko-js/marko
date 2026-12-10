# Render `{"thread":{}}`
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
    value="t1"
  />
</form>
```

# Update
```js
msg = document.querySelector("[name=msg]");
msg.value = "typed";
msg.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"thread":{"value":{}}}`
## Change
```
REMOVE: form
```

## Patch rejected (navigate)

# Update assertKept
