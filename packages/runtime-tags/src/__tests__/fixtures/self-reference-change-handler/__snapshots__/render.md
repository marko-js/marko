# Render `{"x":"a"}`
```html
<p>
  a
</p>
<button
  class="set"
>
  set
</button>
<button
  class="x"
>
  x
</button>
```

# Update
```js
document.querySelector(selector).click();
```
## Console
```
LOG "change" "a!" "a"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<p>
  b
</p>
<button
  class="set"
>
  set
</button>
<button
  class="x"
>
  x
</button>
```
## Change
```
UPDATE: p::text "a" => "b"
```

# Update
```js
document.querySelector(selector).click();
```
## Console
```
LOG "change" "b!" "b"
```
