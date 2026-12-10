# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update
```html
<p>
  a
</p>
<span>
  4 1
</span>
<span>
  5 1
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("4 1")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("5 1")
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
<span>
  4 1
</span>
<span>
  5 1
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
