# Render `{"x":"one"}`
```html
<p>
  one
</p>
<input
  value="one"
/>
```

# Update `{"x":"two"}`
```html
<p>
  two
</p>
<input
  default-value="one"
  value="two"
/>
```
## Change
```
UPDATE: p::text "one" => "two"
```

# Update
```js
const input = document.querySelector("input");
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<p>
  typed
</p>
<input
  default-value="one"
  value="typed"
/>
```
## Change
```
UPDATE: p::text "two" => "typed"
```

# Update `{"x":"three"}`

# Update assertKeepsTyped
