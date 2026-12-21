# Render `{"$global":{"data":{"filters":{"on":false,"b":false}}}}`
```html
<button />
<div>
  <i>
    A 
  </i>
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true,"b":true}}}}`
```html
<button>
  true
</button>
<div>
  <i>
    B true
  </i>
</div>
```
## Change
```
UPDATE: button::text "" => "true"
REMOVE: div > i
INSERT: div > i
UPDATE: div > i::text@2 "" => "true"
```

# Update
```js
document.querySelector("i").click();
```
```html
<button>
  true
</button>
<div>
  <i>
    B true
  </i>
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"keys\":[\"on\",\"b\"],\"b\":1}"
```
