# Render `{"show":true}`
```html
<button>
  inc
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  inc
</button>
<p>
  1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "1"
```
## Console
```
LOG "await" 1
```
