# Render `{"pick":{"type":"checkbox","value":"a","checkedValue":["b"]}}`
```html
<input
  type="checkbox"
  value="a"
/>
```

# Update `{"pick":{"type":"checkbox","value":"a","checkedValue":["a","b"]}}`
```html
<input
  default-checked=""
  type="checkbox"
  value="a"
/>
```
## Change
```
UPDATE: input[checked] null => ""
```
