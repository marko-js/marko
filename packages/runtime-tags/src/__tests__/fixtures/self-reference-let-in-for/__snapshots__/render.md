# Render `{"items":[{"id":1,"v":"a"},{"id":2,"v":"b"}]}`
```html
<button
  class="add"
>
  add
</button>
<button
  class="row"
>
  a
</button>
<button
  class="row"
>
  b
</button>
```

# Update
```js
document.querySelectorAll(".row")[index].click();
```
## Console
```
LOG "b" true
```

# Update
```js
document.querySelector(".add").click();
```
```html
<button
  class="add"
>
  add
</button>
<button
  class="row"
>
  a
</button>
<button
  class="row"
>
  b
</button>
<button
  class="row"
>
  c
</button>
```
## Change
```
INSERT: button:nth-of-type(4)
```

# Update
```js
document.querySelectorAll(".row")[index].click();
```
## Console
```
LOG "c" true
```
