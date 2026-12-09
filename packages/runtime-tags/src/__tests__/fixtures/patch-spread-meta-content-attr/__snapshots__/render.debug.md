# Render `{"attrs":{"name":"description","content":"a"}}`
```html
<meta
  content="a"
  name="description"
/>
```

# Update `{"attrs":{"name":"description","content":"b"}}`
```html
<meta
  content="b"
  name="description"
/>
```
## Change
```
UPDATE: meta[content] "a" => "b"
```
