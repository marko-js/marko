# Render `{"on":false,"sort":"new","size":"s","plain":"p1"}`
```html
<form>
  <input
    name="on"
    type="checkbox"
  />
  <select
    name="sort"
  >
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
  <input
    name="plain"
    value="p1"
  />
  <input
    name="shown"
    value="new"
  />
  <input
    name="heard"
    value="p1"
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
for (const el of document.querySelectorAll(
  "[name=plain], [name=heard]",
)) {
  el.value = "typed";
  el.dispatchEvent(new view.Event("input", { bubbles: true }));
}
```
```html
<form>
  <input
    checked=""
    name="on"
    type="checkbox"
  />
  <select
    name="sort"
  >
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
  <input
    default-value="p1"
    name="plain"
    value="typed"
  />
  <input
    default-value="old"
    name="shown"
    value="new"
  />
  <input
    name="heard"
    value="p1"
  />
</form>
<p>
  true old m typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(6)[value] "new" => "old"
UPDATE: p::text@0 "false" => "true"
UPDATE: p::text@5 "new" => "old"
UPDATE: p::text@9 "s" => "m"
UPDATE: p::text@11 "" => "typed"
```

# Update `{"on":true,"sort":"top","size":"l","plain":"p2"}`
```html
<form>
  <input
    checked=""
    name="on"
    type="checkbox"
  />
  <select
    name="sort"
  >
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
  <input
    default-value="p2"
    name="plain"
    value="typed"
  />
  <input
    default-value="old"
    name="shown"
    value="new"
  />
  <input
    default-value="p1"
    name="heard"
    value="p2"
  />
</form>
<p>
  true old m typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(5)[value] "p1" => "p2"
```

# Update assertEdits
