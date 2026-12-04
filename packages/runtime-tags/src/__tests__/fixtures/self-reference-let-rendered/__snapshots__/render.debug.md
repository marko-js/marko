# Render `{"x":"a"}`
```html
<p>
  a a
</p>
<button
  class="b"
>
  b
</button>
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
<p>
  a! a
</p>
<button
  class="b"
>
  b
</button>
<button
  class="log"
>
  log
</button>
```
## Change
```
UPDATE: p::text@0 "a" => "a!"
```

# Update
```js
document.querySelector(selector).click();
```
## Console
```
LOG "a" true
```
