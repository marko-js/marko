# Render `{"color":"red"}`
```html
<span
  style="color:red;display:block"
>
  x
</span>
```

# Update `{"color":{"SECRET_shade":1}}`
```html
<span
  style="color:blue;display:block"
>
  x
</span>
```
## Change
```
UPDATE: span[style] "display:block;color:red" => "display: block; color: blue;"
```
