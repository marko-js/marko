# Render `{"title":"first"}`
```html
<a
  href="/next"
>
  ready 1
</a>
```

# Update `{"title":"second"}`
```html
<a
  href="/next"
>
  ready 1
</a>
```
## Change
```
UPDATE: a::text@0 "loading" => "ready"
UPDATE: a::text@0 "ready" => "ready"
UPDATE: a::text@6 "1" => "1"
UPDATE: a::text@6 "2" => "1"
```

## Patch rejected (navigate)

# Update settled
