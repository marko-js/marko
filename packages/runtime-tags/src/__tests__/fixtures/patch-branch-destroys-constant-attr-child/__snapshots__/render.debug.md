# Render
```html
<button>
  Toggle
</button>
<div
  class="red"
/>
```
## Console
```
LOG "mounted" "red"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Toggle
</button>
```
## Change
```
REMOVE: div
```
## Console
```
LOG "destroyed" "red"
```
