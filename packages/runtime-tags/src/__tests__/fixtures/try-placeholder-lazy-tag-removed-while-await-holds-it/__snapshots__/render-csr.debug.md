# Render
```html
<button
  class="off"
>
  off
</button>
<button
  class="show"
>
  show
</button>
<button
  class="pend"
>
  pend
</button>
<b>
  content
</b>
```

# Update
```js
document.querySelector(".show").click();
await Promise.resolve();
document.querySelector(".pend").click();
```

# Update
```html
<button
  class="off"
>
  off
</button>
<button
  class="show"
>
  show
</button>
<button
  class="pend"
>
  pend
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

# Update holdsTag

# Update
```js
document.querySelector(".off").click();
```
```html
<button
  class="off"
>
  off
</button>
<button
  class="show"
>
  show
</button>
<button
  class="pend"
>
  pend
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
