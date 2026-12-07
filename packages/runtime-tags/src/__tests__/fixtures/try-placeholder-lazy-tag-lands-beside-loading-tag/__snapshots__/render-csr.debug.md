# Render
```html
<button
  id="show"
>
  show
</button>
<button
  id="load"
>
  load
</button>
```

# Update
```js
document.querySelector("#show").click();
```

# Update
```html
<button
  id="show"
>
  show
</button>
<button
  id="load"
>
  load
</button>
<em>
  loading
</em>
```
## Change
```
INSERT: em
```

# Update stillLoading

# Update
```js
document.querySelector("#load").click();
```

# Update
```html
<button
  id="show"
>
  show
</button>
<button
  id="load"
>
  load
</button>
<span
  class="first"
>
  first
</span>
<span
  class="second"
>
  second
</span>
```
## Change
```
REMOVE: em
INSERT: .first, .second
```

# Update showsBoth
