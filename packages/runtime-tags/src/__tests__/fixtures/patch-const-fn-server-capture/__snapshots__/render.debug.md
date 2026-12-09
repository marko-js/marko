# Render `{"show":true,"text":"a","decor":{}}`
```html
<p>
  a!
</p>
```

# Update `{"show":true,"text":"b","decor":{}}`
```html
<p>
  b!
</p>
```
## Change
```
REMOVE: p::text("a!")
INSERT: p::text("b!")
```
