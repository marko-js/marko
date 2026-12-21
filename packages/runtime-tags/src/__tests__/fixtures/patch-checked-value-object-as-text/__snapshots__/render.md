# Render `{"checked":[{"v":"a"}],"v":{"v":"a"}}`
```html
<input
  checked=""
  type="checkbox"
  value="label-a"
/>
```

# Update `{"checked":[{"v":"a"}],"v":{"v":"b"}}`
```html
<input
  checked=""
  type="checkbox"
  value="label-b"
/>
```
## Change
```
UPDATE: input[checked] "" => null
UPDATE: input[value] "label-a" => "label-b"
```
