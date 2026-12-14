# Render
```html
<form
  action="/search"
  method="POST"
>
  <input
    name="q"
  />
</form>
```

# Update
```js
const el = document.querySelector("input");
el.value = "typed";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```

# Update assertReset
