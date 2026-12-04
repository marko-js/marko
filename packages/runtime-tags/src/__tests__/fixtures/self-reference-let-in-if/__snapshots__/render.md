# Render `{"x":"a"}`
```html
<button
  class="toggle"
>
  toggle
</button>
<p>
  a
</p>
<button
  class="log"
>
  log
</button>
```

# Update
```js
document.querySelector(selector).click();
```
## Console
```
LOG "a" true
```

# Update
```js
document.querySelector(selector).click();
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
REMOVE: p
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
<p>
  a
</p>
<button
  class="log"
>
  log
</button>
```
## Change
```
INSERT: p, .log
UPDATE: p::text " " => "a"
```

# Update
```js
document.querySelector(selector).click();
```
## Console
```
LOG "a" true
```
