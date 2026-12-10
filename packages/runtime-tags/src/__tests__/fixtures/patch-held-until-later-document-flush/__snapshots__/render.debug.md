# Render `{"a":{"value":"a"},"b":{"value":"x"}}`
```html
<em>
  loading
</em>
```

# Update `{"a":{"value":"b"},"b":{"value":"y"}}`

# Update
```html
<em>
  loading
</em>
```
## Change
```
INSERT: t > i::text("a")
```

# Update
```html
<i>
  b
</i>
<s>
  y
</s>
```
## Change
```
REMOVE: em
INSERT: i, s
UPDATE: i::text "a" => "b"
INSERT: s::text("y")
UPDATE: s::text "x" => "y"
```
