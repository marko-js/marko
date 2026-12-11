# Render `{"show":false,"label":"a","promise":"a","inner":{}}`

# Update `{"show":true,"label":"b","promise":"SECRET_b","inner":{}}`
```html
<p>
  b:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "b"
UPDATE: p::text@2 "" => "a"
```
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

## Patch rejected (navigate)
