# Render `{"title":"a"}`
```html
<div>
  <button>
    send a
  </button>
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div
```

# Update `{"title":"b"}`

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <button>
    send b
  </button>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div
INSERT: div > button
UPDATE: div > button::text@5 "" => "b"
```

# Update `{"title":"c"}`
```html
<div>
  <button>
    send c
  </button>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div > button::text@5 "b" => "c"
```
