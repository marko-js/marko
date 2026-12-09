# Render `{}`
```html
<span
  class="badge"
>
  x
</span>
```

# Update `{"user":{"name":"SECRET_name"}}`
```html
<span
  class="badge admin"
>
  x
</span>
```
## Change
```
UPDATE: .badge.admin[class] "badge" => "badge admin"
```

# Update `{"user":null}`
```html
<span
  class="badge"
>
  x
</span>
```
## Change
```
UPDATE: .badge[class] "badge admin" => "badge"
```
