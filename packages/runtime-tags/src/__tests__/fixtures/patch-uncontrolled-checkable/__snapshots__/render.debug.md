# Render `{"on":false,"size":"s"}`
```html
<form>
  <input
    class="left"
    type="checkbox"
  />
  <input
    checked=""
    name="size"
    type="radio"
    value="s"
  />
  <input
    name="size"
    type="radio"
    value="m"
  />
  <input
    name="size"
    type="radio"
    value="l"
  />
</form>
```

# Update `{"on":true,"size":"m"}`
```html
<form>
  <input
    class="left"
    default-checked=""
    type="checkbox"
  />
  <input
    checked=""
    name="size"
    type="radio"
    value="s"
  />
  <input
    default-checked=""
    name="size"
    type="radio"
    value="m"
  />
  <input
    name="size"
    type="radio"
    value="l"
  />
</form>
```
## Change
```
UPDATE: .left[checked] null => ""
UPDATE: form > input:nth-of-type(2)[checked] "" => null
UPDATE: form > input:nth-of-type(3)[checked] null => ""
```
