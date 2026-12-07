# Render
```html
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
<button
  class="settle"
>
  settle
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
  class="show"
>
  show
</button>
<button
  class="pend"
>
  pend
</button>
<button
  class="settle"
>
  settle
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
document.querySelector(".settle").click();
```
```html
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
<button
  class="settle"
>
  settle
</button>
<b>
  content
</b>
<span
  class="child"
>
  2/2
</span>
```
## Change
```
REMOVE: em
INSERT: b, .child
```

# Update showsSettledValue
