# Render `{"a":false,"b":false}`
```html
<span
  class="s"
>
  x
</span>
```

# Update `{"a":false,"b":true}`
```html
<span
  class="s b"
>
  x
</span>
```
## Change
```
UPDATE: .s.b[class] "s" => "s b"
```

# Update `{"a":true,"b":true}`
```html
<span
  class="s b a"
>
  x
</span>
```
## Change
```
UPDATE: .s.b.a[class] "s b" => "s b a"
```
