# Render `{"shown":{},"text":"t1"}`
```html
<p>
  s1
</p>
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="t1"
  />
</form>
```

# Update
```js
field = document.querySelector("[name=text]");
field.value = "typed";
field.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"shown":{"value":"s2"},"created":{"value":"c2"},"text":"t2"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="t2"
  />
</form>
```
## Change
```
REMOVE: p
UPDATE: form > input[value] "t1" => "t2"
```

# Update assertReset

# Update `{"shown":{"value":"s2"},"created":{"value":"c2"},"text":"t2"}`
```html
<p>
  s2
</p>
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="t2"
  />
</form>
<p>
  c2
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
INSERT: p:nth-of-type(2)
```
