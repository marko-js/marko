# Render `{"show":false,"promise":"a","inner":{}}`

# Update `{"show":true,"promise":"SECRET_b","inner":{}}`
```html
<p>
  a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "a"
```

## Patch rejected (navigate)
