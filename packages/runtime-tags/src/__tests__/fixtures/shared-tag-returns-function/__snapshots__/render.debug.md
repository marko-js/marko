# Render
```html
<button
  class="a"
>
  a
</button>
<button
  class="b"
>
  b
</button>
```
## Console
```
LOG ""
```

# Update
```js
document.querySelector(".a").click();
```
## Console
```
LOG "a"
```

# Update
```js
document.querySelector(".b").click();
```
## Console
```
LOG "a,b"
```
