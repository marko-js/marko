# Render `{"shop":true,"label":"Products"}`
```html
<p>
  Products
</p>
```

# Update `{"shop":true,"label":"Cart"}`
```html
<p>
  Cart
</p>
```
## Change
```
UPDATE: p::text "Products" => "Cart"
```

# Update `{"shop":false,"label":"Articles"}`

## Patch rejected (navigate)
