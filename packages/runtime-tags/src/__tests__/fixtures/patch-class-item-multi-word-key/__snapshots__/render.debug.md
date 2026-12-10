# Render `{"on":false}`
```html
<span
  class="badge"
>
  x
</span>
```

# Update `{"on":true}`
```html
<span
  class="badge is-on now"
>
  x
</span>
```
## Change
```
UPDATE: .badge.is-on.now[class] "badge is-on" => "badge is-on now"
UPDATE: .badge.is-on.now[class] "badge" => "badge is-on now"
```

# Update `{"on":false}`
```html
<span
  class="badge"
>
  x
</span>
```
## Change
```
UPDATE: .badge[class] "badge is-on now" => "badge"
UPDATE: .badge[class] "badge now" => "badge"
```
