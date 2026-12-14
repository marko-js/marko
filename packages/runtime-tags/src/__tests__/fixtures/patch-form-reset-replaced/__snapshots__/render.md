# Render `{"step":1,"plain":"p1","text":"t1"}`
```html
<form
  action="/one"
  method="POST"
>
  <input
    name="plain"
    value="p1"
  />
  <input
    name="text"
    value="t1"
  />
</form>
```

# Update
```js
for (const name of ["plain", "text"]) {
  const el = field(document, name);
  el.value = name + " typed";
  el.dispatchEvent(
    new document.defaultView.Event("input", { bubbles: true }),
  );
}
```

# Update `{"step":2,"plain":"p2","text":"t1"}`
```html
<form
  action="/two"
  method="POST"
>
  <input
    name="plain"
    value="p2"
  />
  <input
    name="text"
    value="text typed"
  />
</form>
```
## Change
```
REMOVE: form
INSERT: form
UPDATE: form > input:nth-of-type(1)[value] null => "p2"
UPDATE: form > input:nth-of-type(2)[value] null => "text typed"
```

# Update assertFresh
