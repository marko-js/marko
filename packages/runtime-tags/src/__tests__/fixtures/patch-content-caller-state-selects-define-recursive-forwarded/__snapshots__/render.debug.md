# Render `{"title":"a"}`
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"title":"b","open":true}`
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
INSERT: div > button
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <button>
    send b
  </button>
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
INSERT: div > button:nth-of-type(1)
UPDATE: div > button:nth-of-type(1)::text@5 "" => "b"
```

# Update `{"title":"c","open":false}`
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
REMOVE: div > button
UPDATE: div > button::text@5 "b" => "c"
```

# Update `{"title":"d","open":true}`
```html
<div>
  <button>
    send d
  </button>
  <button>
    send d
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
UPDATE: div > button:nth-of-type(1)::text@5 "c" => "d"
INSERT: div > button:nth-of-type(2)
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <button>
    send d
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
REMOVE: div > button
```

# Update `{"title":"e","open":true}`
```html
<div>
  <button>
    send e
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
UPDATE: div > button::text@5 "d" => "e"
```
