# Render `{"label":"a"}`

# Update
```html
<span>
  1 a
</span>
<span>
  2 a
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("1 ")
INSERT: span:nth-of-type(1)::text("a")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("2 ")
INSERT: span:nth-of-type(2)::text("a")
```

# Update `{"label":"b"}`
```html
<span>
  1 b
</span>
<span>
  2 b
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text@2 "a" => "b"
UPDATE: span:nth-of-type(2)::text@2 "a" => "b"
```
