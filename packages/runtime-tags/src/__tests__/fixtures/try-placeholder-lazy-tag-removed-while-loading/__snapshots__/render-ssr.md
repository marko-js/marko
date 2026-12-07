# Render
```html
<button>
  toggle
</button>
<b>
  content
</b>
```

# Update
```js
const button = document.querySelector("button");
button.click();
await Promise.resolve();
button.click();
```
```html
<button>
  toggle
</button>
<b>
  content
</b>
```
## Change
```
INSERT: em
REMOVE: b
REMOVE: em
INSERT: b
```

# Update showsContent
