# Render `{"tag":"DIV"}`
```html
<button>
  update
</button>
<div
  class="count-0"
>
  body
</div>
```

# Update
```js
document.querySelector("button").click();
```
## Error
```
A dynamic tag rendered the native `<DIV>` tag where `<div>` was. The browser's parser ignores the difference in case but the client does not, so the element is created again when it updates. Write the name as the browser parses it: lowercase in HTML, and SVG's mixed case, as in `foreignObject`.
```
