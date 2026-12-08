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
```
## Console
```
WARN "A lazy load trigger could not find an element matching \".load\". The module was loaded immediately."
```

# Update
```js
document.querySelector(".load").click();
```

# Update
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
INSERT: .toggle, a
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
