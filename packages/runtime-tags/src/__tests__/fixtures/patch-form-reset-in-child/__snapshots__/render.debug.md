# Render `{"plain":"p1"}`
```html
<p>
  p1
</p>
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p1"
  />
</form>
```

# Update
```js
const el = document.querySelector("input");
el.value = "typed";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```

# Update `{"plain":"p2"}`
```html
<p>
  p2
</p>
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p2"
  />
</form>
```
## Change
```
UPDATE: p::text "p1" => "p2"
UPDATE: form > input[value] "p1" => "p2"
```

# Update assertReset
