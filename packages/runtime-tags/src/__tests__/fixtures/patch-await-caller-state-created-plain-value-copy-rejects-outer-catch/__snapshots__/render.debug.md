# Render `{"show":false,"promise":"a","inner":{}}`

# Update `{"show":true,"promise":"SECRET_b","inner":{}}`
```html
<p>
  a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "a"
```
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

## Patch rejected (navigate)
