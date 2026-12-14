# Render `{"text":"before"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="before"
  />
</form>
```

# Update `{"text":"after","created":{"value":"ready"}}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="after"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "before" => "after"
```

# Update
```js
assert.equal(document.querySelector("input").value, "after");
```

# Update `{"text":"after","created":{"value":"ready"}}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="text"
    value="after"
  />
</form>
<button>
  ready
</button>
```
## Change
```
INSERT: button
```
