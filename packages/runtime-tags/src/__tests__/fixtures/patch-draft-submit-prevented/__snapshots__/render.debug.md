# Render `{"msg":"src","plain":"p1"}`
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
    value="src"
  />
  <input
    name="plain"
    value="p1"
  />
</form>
<p>
  src
</p>
```

# Update
```js
for (const name of ["msg", "plain"]) {
  const el = document.querySelector(`[name=${name}]`);
  el.value = name + " typed";
  el.dispatchEvent(
    new document.defaultView.Event("input", { bubbles: true }),
  );
}
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    default-value="src"
    name="msg"
    value="msg typed"
  />
  <input
    default-value="p1"
    name="plain"
    value="plain typed"
  />
</form>
<p>
  msg typed
</p>
```
## Change
```
UPDATE: p::text "src" => "msg typed"
```

# Update
```js
document.querySelector("form").requestSubmit();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    default-value="src"
    name="msg"
    value="msg typed"
  />
  <input
    default-value="p1"
    name="plain"
    value="plain typed"
  />
</form>
<p>
  msg typed
</p>
```
## Change
```
UPDATE: p::text "" => "msg typed"
UPDATE: p::text "msg typed" => "msg typed"
```

# Update assertUndone
