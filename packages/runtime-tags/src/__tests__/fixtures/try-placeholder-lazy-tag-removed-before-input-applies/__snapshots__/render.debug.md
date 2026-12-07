# Render
```html
<button
  class="first"
>
  first
</button>
<button
  class="toggle"
>
  toggle
</button>
<b>
  content
</b>
```

# Update
```js
document.querySelector(".first").click();
```

# Update
```html
<button
  class="first"
>
  first
</button>
<button
  class="toggle"
>
  toggle
</button>
<span
  class="child"
>
  first
</span>
<b>
  content
</b>
```
## Change
```
INSERT: .child
```

# Update
```js
const button = document.querySelector(".toggle");
button.click();
await Promise.resolve();
button.click();
```

# Update showsContent
