# Render `{"$global":{"data":{"filters":{"on":false}}}}`
```html
<section>
  <button />
</section>
```

# Update `{"$global":{"data":{"filters":{"on":true}}}}`
```html
<section>
  <button>
    true
  </button>
</section>
```
## Change
```
UPDATE: section > button::text "" => "true"
```

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <button>
    true
  </button>
</section>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":false}"
```
