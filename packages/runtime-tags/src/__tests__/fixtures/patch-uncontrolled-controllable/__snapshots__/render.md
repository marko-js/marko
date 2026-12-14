# Render `{"q":"a"}`
```html
<form>
  <input
    value="a"
  />
</form>
```

# Update
```js
const input = document.querySelector("input");
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"q":"b"}`
```html
<form>
  <input
    default-value="b"
    value="typed"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "a" => "b"
```

# Update assertTyped
