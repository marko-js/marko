# Render `{"size":"s"}`
```html
<form>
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

# Update
```js
document.querySelector("[value=m]").click();
```

# Update `{"size":"l"}`
```html
<form>
  <input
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
    default-checked=""
    name="size"
    type="radio"
    value="l"
  />
</form>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[checked] "" => null
UPDATE: form > input:nth-of-type(3)[checked] null => ""
```

# Update assertNoneChecked
