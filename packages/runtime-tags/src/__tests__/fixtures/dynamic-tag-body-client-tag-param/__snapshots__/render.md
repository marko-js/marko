# Render `{"note":"b"}`
```html
<button>
  swap
</button>
<b>
  b
</b>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  swap
</button>
<i>
  b
</i>
```
## Change
```
REMOVE: b
INSERT: i
UPDATE: i::text " " => "b"
```
