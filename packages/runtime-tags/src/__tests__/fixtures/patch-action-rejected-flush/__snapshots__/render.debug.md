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
## Console
```
ERROR Error: A patch changes a branch the page holds no marker for: the `<if>`'s condition differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)

# Update settled
