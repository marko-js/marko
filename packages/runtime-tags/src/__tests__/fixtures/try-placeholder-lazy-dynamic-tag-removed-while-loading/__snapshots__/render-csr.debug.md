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

# Update
```html
<button>
  toggle
</button>
<em>
  loading
</em>
```
## Change
```
REMOVE: b
INSERT: em
```

# Update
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
REMOVE: em
INSERT: b
```

# Update showsContent
