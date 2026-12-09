# Render `{"id":"a"}`
```html
<form>
  <input
    name="id"
    type="hidden"
    value="a"
  />
</form>
```

# Update `{"id":"b"}`
```html
<form>
  <input
    name="id"
    type="hidden"
    value="b"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "a" => "b"
```

# Update assertMoved

# Update
```html
<form>
  <input
    name="id"
    type="hidden"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "b" => null
```

# Update assertCleared
