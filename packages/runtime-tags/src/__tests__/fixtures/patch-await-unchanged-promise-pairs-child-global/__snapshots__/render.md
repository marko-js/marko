# Render `{"$global":{"suffix":"a","serializedGlobals":["suffix"]}}`

# Update
```html
<span>
  2a
</span>
<span>
  3a
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("2a")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("3a")
```

# Update `{"$global":{"suffix":"b","serializedGlobals":["suffix"]}}`
```html
<span>
  2b
</span>
<span>
  3b
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text "2a" => "2b"
UPDATE: span:nth-of-type(2)::text "3a" => "3b"
```
