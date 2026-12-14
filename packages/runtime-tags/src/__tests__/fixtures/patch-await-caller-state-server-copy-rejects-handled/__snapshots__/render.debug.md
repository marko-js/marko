# Render `{"label":"a","promise":{"value":"a"}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update listen

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```
## Change
```
INSERT: p
INSERT: p::text("a")
```

# Update `{"label":"b","promise":{"value":{}}}`
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

## Patch rejected (navigate)

# Update noneUnhandled
