# Render `{"$global":{"data":{"filters":{"on":false}}}}`
```html
<div>
  <span>
    <button />
  </span>
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true}}}}`
```html
<div>
  <span>
    <button>
      true
    </button>
  </span>
</div>
```
## Change
```
UPDATE: div > span > button::text "" => "true"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    <button>
      true
    </button>
  </span>
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":false}"
```
