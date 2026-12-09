# Render `{"n":1}`
```html
<button>
  log
</button>
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "click" "v" 2
```

# Update `{"n":2}`

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "click" "v" 4
```
