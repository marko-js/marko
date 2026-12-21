# Render `{"field":{"value":"SHOWN_a"},"box":{"type":"checkbox","checked":true},"more":{"open":true}}`
```html
<input
  value="SHOWN_a"
/>
<input
  checked=""
  type="checkbox"
/>
<details
  open=""
>
  <summary>
    s
  </summary>
</details>
```

# Update `{"field":{"value":null},"box":{"type":"checkbox","checked":false},"more":{"open":false}}`
```html
<input
  value="SHOWN_a"
/>
<input
  checked=""
  type="checkbox"
/>
<details
  open=""
>
  <summary>
    s
  </summary>
</details>
```
## Change
```
UPDATE: input:nth-of-type(1)[value] "SHOWN_a" => ""
UPDATE: input:nth-of-type(2)[checked] "" => null
```

# Update `{"field":{"value":"SHOWN_b"},"box":{"type":"checkbox","checked":true},"more":{"open":true}}`
```html
<input
  default-value="SHOWN_b"
  value="SHOWN_a"
/>
<input
  checked=""
  type="checkbox"
/>
<details
  open=""
>
  <summary>
    s
  </summary>
</details>
```
## Change
```
UPDATE: input:nth-of-type(1)[value] "" => "SHOWN_b"
UPDATE: input:nth-of-type(2)[checked] null => ""
```
