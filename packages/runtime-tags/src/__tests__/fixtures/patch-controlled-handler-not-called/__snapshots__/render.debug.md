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
## Console
```
LOG "change" "typed"
```

# Update `{"q":"b"}`

# Update `{"q":"c"}`

# Update assertShown
