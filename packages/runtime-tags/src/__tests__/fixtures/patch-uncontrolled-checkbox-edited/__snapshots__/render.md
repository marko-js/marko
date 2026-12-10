# Render `{"on":false}`
```html
<form>
  <input
    class="left"
    type="checkbox"
  />
  <input
    class="checked"
    type="checkbox"
  />
</form>
```

# Update
```js
document.querySelector(".checked").click();
```

# Update `{"on":true}`
```html
<form>
  <input
    class="left"
    default-checked=""
    type="checkbox"
  />
  <input
    checked=""
    class="checked"
    type="checkbox"
  />
</form>
```
## Change
```
UPDATE: .left[checked] null => ""
UPDATE: .checked[checked] null => ""
```
