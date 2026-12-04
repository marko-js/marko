# Render `{"show":true}`
```html
<button>
  inc
</button>
<p>
  0
</p>
```
## Console
```
LOG "await" 0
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
UPDATE: p::text "0" => "1"
```
## Console
```
LOG "await" 1
```
