# Render `{"$global":{"data":{"filters":{"on":false,"fail":true}}}}`
```html
<div>
  <button />
</div>
```

# Update `{"$global":{"data":{"filters":{"on":true,"fail":true}}}}`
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
