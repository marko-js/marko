# Render `{"type":"hidden","v":"a"}`
```html
<form>
  <input
    type="hidden"
    value="a"
  />
</form>
```

# Update `{"type":"hidden","v":"b"}`
```html
<form>
  <input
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

# Update `{"type":"hidden"}`
```html
<form>
  <input
    type="hidden"
  />
</form>
```
## Change
```
UPDATE: form > input[value] "b" => null
```

# Update assertCleared

# Update `{"type":"text","v":"c"}`
```html
<form>
  <input
    default-value="c"
    type="text"
  />
</form>
```
## Change
```
UPDATE: form > input[type] "hidden" => "text"
UPDATE: form > input[value] null => "c"
```

# Update `{"type":"hidden","v":"d"}`
```html
<form>
  <input
    type="hidden"
    value="d"
  />
</form>
```
## Change
```
UPDATE: form > input[type] "text" => "hidden"
UPDATE: form > input[value] "c" => "d"
```

# Update assertCrossed
