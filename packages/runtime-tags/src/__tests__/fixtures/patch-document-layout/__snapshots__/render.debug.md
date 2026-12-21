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
## Console
```
ERROR Error: A patch cannot replace the document layout.
```

## Patch rejected (navigate)
