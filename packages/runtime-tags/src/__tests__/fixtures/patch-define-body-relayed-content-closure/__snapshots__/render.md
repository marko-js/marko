# Render `{"$global":{"data":{"filters":{"on":true,"n":1}}}}`
```html
<span>
  true
</span>
<div>
  <button>
    true
  </button>
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true,"n":2}}}}`

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  true
</span>
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":false,\"n\":2}"
```
