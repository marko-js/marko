# Render `{"outer":{},"inner":{}}`
```html
<p>
  o1
</p>
<form
  action="/inner"
  method="POST"
>
  <input
    name="inner"
    value="i1"
  />
</form>
```

# Update
```js
field = document.querySelector("[name=inner]");
field.value = "typed";
field.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"outer":{"value":"o2"},"inner":{"value":"i2"}}`
## Change
```
REMOVE: form
REMOVE: p
```

# Update assertHeld

# Update `{"outer":{"value":"o2"},"inner":{"value":"i2"}}`
```html
<p>
  o2
</p>
```
## Change
```
REMOVE: form
INSERT: p, form
```

# Update assertHeld

# Update `{"outer":{"value":"o2"},"inner":{"value":"i2"}}`
```html
<p>
  o2
</p>
<form
  action="/inner"
  method="POST"
>
  <input
    name="inner"
    value="i2"
  />
</form>
```
## Change
```
INSERT: form
```

# Update assertReset
