# Render `{"label":"a"}`
```html
<output>
  f:a
</output>
```

# Update `{"label":"b"}`
```html
<output>
  f:b
</output>
```
## Change
```
REMOVE: output::text("f:a")
INSERT: output::text("f:b")
```

# Update assertShown

# Update `{"label":"c"}`
```html
<output>
  f:c
</output>
```
## Change
```
REMOVE: output::text("f:b")
INSERT: output::text("f:c")
```

# Update assertShown
