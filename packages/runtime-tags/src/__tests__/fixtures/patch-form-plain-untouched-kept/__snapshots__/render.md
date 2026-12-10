# Render `{"post":{"title":"Post 1"}}`
```html
<form
  method="post"
>
  <input
    name="title"
    value="Post 1"
  />
</form>
```

# Update `{"post":{"title":"Post 2"}}`
```html
<form
  method="post"
>
  <input
    default-value="Post 2"
    name="title"
    value="Post 1"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "Post 1" => "Post 2"
```

# Update assertKept
