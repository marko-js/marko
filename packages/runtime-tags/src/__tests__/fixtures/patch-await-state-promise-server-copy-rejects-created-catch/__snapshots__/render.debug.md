# Render `{"promise":{},"label":"a"}`
```html
<p>
  a:a
</p>
<b>
  a
</b>
```

# Update `{"promise":{"value":{}},"label":"b"}`
```html
<p>
  a:a
</p>
<b>
  b
</b>
```
## Change
```
UPDATE: b::text "a" => "b"
```
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

## Patch rejected (navigate)
