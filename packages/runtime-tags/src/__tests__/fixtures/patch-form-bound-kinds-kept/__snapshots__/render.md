# Render `{"on":false,"sort":"new","size":"s"}`
```html
<form>
  <input
    type="checkbox"
  />
  <select>
    <option
      selected=""
      value="new"
    >
      New
    </option>
    <option
      value="old"
    >
      Old
    </option>
    <option
      value="top"
    >
      Top
    </option>
  </select>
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
<p>
  false new s
</p>
```

# Update
```js
const view = document.defaultView;
document.querySelector("[type=checkbox]").click();
const select = document.querySelector("select");
select.value = "old";
select.dispatchEvent(new view.Event("input", { bubbles: true }));
document.querySelector("[value=m]").click();
```
```html
<form>
  <input
    checked=""
    type="checkbox"
  />
  <select>
    <option
      default-selected=""
      value="new"
    >
      New
    </option>
    <option
      selected=""
      value="old"
    >
      Old
    </option>
    <option
      value="top"
    >
      Top
    </option>
  </select>
  <input
    default-checked=""
    name="size"
    type="radio"
    value="s"
  />
  <input
    checked=""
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
<p>
  true old m
</p>
```
## Change
```
UPDATE: p::text@0 "false" => "true"
UPDATE: p::text@5 "new" => "old"
UPDATE: p::text@9 "s" => "m"
```

# Update `{"on":true,"sort":"top","size":"l"}`

# Update assertEdits
