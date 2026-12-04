# Render `{"promise":{}}`

# Update
```html
<p>
  a
</p>
<button>
  log
</button>
```
## Change
```
INSERT: p, button
UPDATE: p::text " " => "a"
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "a" true
```
