# Render
```html
<button
  class="first"
>
  first
</button>
<button
  class="show"
>
  show
</button>
<button
  class="inc"
>
  inc
</button>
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
  class="show"
>
  show
</button>
<button
  class="inc"
>
  inc
</button>
<span
  class="child"
>
  0/0
</span>
<span
  class="applied"
>
  0
</span>
```
## Change
```
INSERT: .child, .applied
```

# Update
```js
document.querySelector(".show").click();
await Promise.resolve();
document.querySelector(".inc").click();
```
```html
<button
  class="first"
>
  first
</button>
<button
  class="show"
>
  show
</button>
<button
  class="inc"
>
  inc
</button>
<span
  class="child"
>
  0/0
</span>
<span
  class="applied"
>
  0
</span>
<span
  class="child"
>
  2/2
</span>
<span
  class="applied"
>
  0,2
</span>
```
## Change
```
INSERT: span:nth-of-type(3), span:nth-of-type(4)
```

# Update showsNewValue
