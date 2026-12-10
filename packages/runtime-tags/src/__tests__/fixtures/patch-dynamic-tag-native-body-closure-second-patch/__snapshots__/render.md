# Render `{"$global":{"data":{"filters":{"on":false}}}}`
```html
<div>
  <button />
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true}}}}`
```html
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "" => "true"
```

# Update `{"$global":{"data":{"filters":{"on":false}}}}`
```html
<div>
  <button />
</div>
```
## Change
```
UPDATE: div > button::text "true" => ""
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <button />
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":true}"
```
