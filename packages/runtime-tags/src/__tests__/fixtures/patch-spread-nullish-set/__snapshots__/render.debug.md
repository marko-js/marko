# Render `{"attrs":{"title":"a"}}`
```html
<div
  title="a"
>
  x
</div>
```

# Update `{"attrs":null}`
```html
<div>
  x
</div>
```
## Change
```
UPDATE: div[title] "a" => null
```
