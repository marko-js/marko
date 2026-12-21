# Render `{"show":false}`
```html
<p>
  0
</p>
```

# Update `{"show":true}`
```html
<p>
  0
</p>
<span>
  1
</span>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "1"
```
## Console
```
ERROR Error: `count` is a [tag variable](https://markojs.com/docs/reference/language#tag-variables) and can only be assigned within a script or event handler, not while rendering.
```

## Patch rejected (navigate)
