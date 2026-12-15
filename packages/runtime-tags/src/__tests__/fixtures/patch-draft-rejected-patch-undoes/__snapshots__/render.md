# Render `{"page":1}`
```html
<a
  href="/next"
>
  1
</a>
```

# Update `{"page":2}`
```html
<a
  href="/next"
>
  1
</a>
```
## Change
```
UPDATE: a::text "1" => "1"
UPDATE: a::text "2" => "1"
```

## Patch rejected (navigate)

# Update assertUndone
