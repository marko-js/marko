# Render `{"label":"a"}`

# Update
```html
<span>
  2 a
</span>
<span>
  3 a
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("2 ")
INSERT: span:nth-of-type(1)::text("a")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("3 ")
INSERT: span:nth-of-type(2)::text("a")
```

# Update `{"label":"b"}`
```html
<span>
  2 b
</span>
<span>
  3 b
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text@2 "a" => "b"
UPDATE: span:nth-of-type(2)::text@2 "a" => "b"
```
