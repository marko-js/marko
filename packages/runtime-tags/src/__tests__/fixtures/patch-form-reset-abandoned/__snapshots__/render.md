# Render `{"msg":"","note":"n1","thread":{}}`
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
  />
  <input
    name="note"
    value="n1"
  />
</form>
<ul>
  t1
</ul>
```

# Update
```js
msg = document.querySelector("[name=msg]");
note = document.querySelector("[name=note]");
for (const el of [msg, note]) {
  el.value = text;
  el.dispatchEvent(
    new document.defaultView.Event("input", { bubbles: true }),
  );
}
```

# Update `{"msg":"","note":"n1","thread":{"value":"t2"}}`
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
  />
  <input
    name="note"
    value="hello"
  />
</form>
<ul>
  t2
</ul>
```
## Change
```
INSERT: i
REMOVE: form
REMOVE: i
REMOVE: ul
INSERT: form, ul
UPDATE: form > input:nth-of-type(2)[value] "n1" => "hello"
```

# Update assertShown

# Update
```js
msg = document.querySelector("[name=msg]");
note = document.querySelector("[name=note]");
for (const el of [msg, note]) {
  el.value = text;
  el.dispatchEvent(
    new document.defaultView.Event("input", { bubbles: true }),
  );
}
```

# Update `{"msg":"","note":"n1","thread":{"value":"t3"}}`
```html
<i>
  loading
</i>
```
## Change
```
REMOVE: form
REMOVE: ul
INSERT: i
```

# Update abandon

# Update `{"msg":"","note":"n1","thread":{"value":"t3"}}`

# Update assertShown
