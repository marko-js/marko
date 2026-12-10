# Render `{"title":"a"}`
```html
<output>
  a
</output>
<output>
  a!
</output>
```

# Update `{"title":"b"}`
```html
<output>
  b
</output>
<output>
  b!
</output>
```
## Change
```
REMOVE: output:nth-of-type(1)::text("a")
INSERT: output:nth-of-type(1)::text("b")
REMOVE: output:nth-of-type(2)::text("a!")
INSERT: output:nth-of-type(2)::text("b!")
```

# Update watchLiveStop

# Update `{"title":"b"}`

# Update assertSupersededReleased
