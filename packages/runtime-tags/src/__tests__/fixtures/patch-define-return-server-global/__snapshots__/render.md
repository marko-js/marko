# Render `{"$global":{"name":"Ada"}}`
```html
<p>
  Hello Ada
</p>
<p>
  Ada
</p>
```

# Update `{"$global":{"name":"Bea"}}`
```html
<p>
  Hello Bea
</p>
<p>
  Bea
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "Hello Ada" => "Hello Bea"
UPDATE: p:nth-of-type(2)::text "Ada" => "Bea"
```
