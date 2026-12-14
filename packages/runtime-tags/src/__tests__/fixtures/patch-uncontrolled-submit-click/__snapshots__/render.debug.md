# Render `{"label":"Save"}`
```html
<button
  class="open"
>
  Edit
</button>
```

# Update
```js
document.querySelector(".open").click();
```
```html
<form>
  <input
    type="submit"
    value="Save"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
INSERT: form
UPDATE: form > input[value] null => "Save"
```

# Update `{"label":"Update"}`
```html
<form>
  <input
    type="submit"
    value="Update"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[value] "Save" => "Update"
```

# Update assertLabel
