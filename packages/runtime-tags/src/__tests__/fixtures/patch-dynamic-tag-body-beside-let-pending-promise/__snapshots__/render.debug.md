# Render `{"wide":false,"user":{"name":"a"},"items":{}}`
```html
<main>
  <i>
    a
  </i>
</main>
<button>
  log
</button>
```

# Update `{"wide":false,"user":{"name":"b"},"items":{}}`
```html
<main>
  <i>
    b
  </i>
</main>
<button>
  log
</button>
```
## Change
```
UPDATE: main > i::text "a" => "b"
```
