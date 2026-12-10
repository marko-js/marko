# Render `{"$global":{"data":{"on":false,"label":"a"}}}`

# Update `{"$global":{"data":{"on":true,"label":"b"}}}`
```html
<div>
  <p>
    <button>
      b
    </button>
  </p>
</div>
```
## Change
```
INSERT: div
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "b"
```
