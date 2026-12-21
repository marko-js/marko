# Render `{"label":"a"}`
```html
<div
  data-seen="a"
>
  a
</div>
```

# Update `{"label":"b"}`
```html
<div
  data-seen="b"
>
  b
</div>
```
## Change
```
UPDATE: div[data-seen] "a" => "b"
UPDATE: div::text "a" => "b"
```
