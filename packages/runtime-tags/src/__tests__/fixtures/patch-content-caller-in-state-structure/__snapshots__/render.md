# Render `{"error":"a"}`
```html
<textarea />
<span>
  a
</span>
<button>
  send
</button>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{}`
```html
<textarea />
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: button
REMOVE: span
```

# Update `{"error":"b"}`
```html
<textarea />
<span>
  b
</span>
<button>
  send
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "b"
INSERT: button:nth-of-type(1)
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
REMOVE: button
REMOVE: span
REMOVE: textarea
```

# Update `{"error":"c"}`

# Update
```js
document.querySelector(".toggle").click();
```
```html
<textarea />
<span>
  c
</span>
<button>
  send
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: textarea
INSERT: span
UPDATE: span::text " " => "c"
INSERT: button:nth-of-type(1)
```
