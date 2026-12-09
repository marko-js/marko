# Render `{"show":false,"label":"a"}`
```html
<section>
  <h2>
    a
  </h2>
</section>
```

# Update `{"show":true,"label":"b"}`

# Update Release

# Update assertFlushWaits

# Update `{"show":false,"label":"c"}`
```html
<section>
  <h2>
    c
  </h2>
</section>
```
## Change
```
UPDATE: section > h2::text "a" => "c"
```
