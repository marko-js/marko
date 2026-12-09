# Render `{"items":[1]}`
```html
loading
```

# Update
```html
<p>
  5
</p>
```
## Change
```
REMOVE: ::text("loading")
INSERT: p
INSERT: p::text("5")
UPDATE: p::text "1" => "5"
```
