# Render `{"prefix":"","rows":[{"id":1,"name":"a"},{"id":2,"name":"b"}]}`
```html
<input
  value="a"
/>
<input
  value="b"
/>
```

# Update `{"prefix":"x-","rows":[{"id":1,"name":"a"},{"id":2,"name":"b"}]}`

# Update
```js
const input = document.querySelectorAll("input")[1];
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"prefix":"y-","rows":[{"id":1,"name":"A"},{"id":2,"name":"B"}]}`

# Update assertShown

# Update `{"prefix":"y-","rows":[{"id":2,"name":"B"},{"id":3,"name":"c"}]}`
```html
<input
  default-value="b"
  value="typed"
/>
<input
  value="y-c"
/>
```
## Change
```
REMOVE: input
INSERT: input:nth-of-type(2)
UPDATE: input:nth-of-type(2)[value] null => "y-c"
```

# Update assertShown
