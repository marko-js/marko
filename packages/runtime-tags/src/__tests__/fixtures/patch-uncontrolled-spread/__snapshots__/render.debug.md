# Render `{"attrs":{"value":"a"}}`
```html
<input
  class="left"
  value="a"
/>
<input
  class="typed"
  value="a"
/>
```

# Update
```js
const typed = document.querySelector(".typed");
typed.value = "typed";
typed.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"attrs":{"value":"b"}}`
```html
<input
  class="left"
  default-value="b"
  value="a"
/>
<input
  class="typed"
  default-value="b"
  value="typed"
/>
```
## Change
```
UPDATE: .left[value] "a" => "b"
UPDATE: .typed[value] "a" => "b"
```
