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
  2
</span>
<span>
  3
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("2")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("3")
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
<span>
  2
</span>
<span>
  3
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
