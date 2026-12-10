# Render
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"open":true}`

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <span>
    bad
  </span>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > span
UPDATE: div > span::text " " => "bad"
```

# Update `{"open":false}`

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div > span
```

# Update `{"open":true}`
