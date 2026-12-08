# Render
```html
<button
  class="load"
>
  load
</button>
<span>
  eager
</span>
<button
  class="toggle"
>
  toggle
</button>
<a>
  body
</a>
```

# Update
```js
document.querySelector(".load").click();
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="load"
>
  load
</button>
<span>
  eager
</span>
<button
  class="toggle"
>
  toggle
</button>
<div>
  body
</div>
```
## Change
```
REMOVE: a
INSERT: div
INSERT: div::text("body")
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="load"
>
  load
</button>
<span>
  eager
</span>
<button
  class="toggle"
>
  toggle
</button>
<a>
  body
</a>
```
## Change
```
REMOVE: div
INSERT: a
```
