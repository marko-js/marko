# Render `{"name":"a-","prefix":"old-","label":"one"}`
```html
<p>
  A-one old-one
</p>
```

# Update `{"name":"a-","prefix":"new-","label":"two"}`
```html
<p>
  A-two new-two
</p>
```
## Change
```
UPDATE: p::text@0 "A-one" => "A-two"
UPDATE: p::text@6 "old-one" => "new-two"
```
