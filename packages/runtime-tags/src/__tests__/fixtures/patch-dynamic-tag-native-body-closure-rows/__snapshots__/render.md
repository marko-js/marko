# Render `{"$global":{"data":{"filters":{"on":false},"rows":[1,2]}}}`
```html
<div>
  <button />
</div>
<div>
  <button />
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true},"rows":[1,2]}}}`
```html
<div>
  <button>
    true
  </button>
</div>
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
UPDATE: div:nth-of-type(1) > button::text "" => "true"
UPDATE: div:nth-of-type(2) > button::text "" => "true"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <button>
    true
  </button>
</div>
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":false,\"row\":1}"
```
