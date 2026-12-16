# Render `{"$global":{"cspNonce":"abc123"}}`
```html
<div
  class="target-box"
  style="--x:10px;color:red !important"
/>
<button
  id="toggle"
>
  Toggle
</button>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class="target-box"
  style="--x:10px;color:blue"
/>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: .target-box[style] "--x: 10px; color: red !important;" => "--x: 10px; color: blue;"
```
