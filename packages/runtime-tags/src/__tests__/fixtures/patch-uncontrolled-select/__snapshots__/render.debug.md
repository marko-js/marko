# Render `{"sort":"new"}`
```html
<form>
  <select
    class="left"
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
  <select
    class="chosen"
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
</form>
```

# Update `{"sort":"old"}`
```html
<form>
  <select
    class="left"
  >
    <option
      selected=""
      value="new"
    >
      New
    </option>
    <option
      default-selected=""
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
  <select
    class="chosen"
  >
    <option
      selected=""
      value="new"
    >
      New
    </option>
    <option
      default-selected=""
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
</form>
```
## Change
```
UPDATE: .left > option:nth-of-type(1)[selected] "" => null
UPDATE: .left > option:nth-of-type(2)[selected] null => ""
UPDATE: .chosen > option:nth-of-type(1)[selected] "" => null
UPDATE: .chosen > option:nth-of-type(2)[selected] null => ""
```

# Update
```js
const select = document.querySelector(".chosen");
select.value = "top";
select.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"sort":"new"}`
```html
<form>
  <select
    class="left"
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
  <select
    class="chosen"
  >
    <option
      default-selected=""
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
      selected=""
      value="top"
    >
      Top
    </option>
  </select>
</form>
```
## Change
```
UPDATE: .left > option:nth-of-type(1)[selected] null => ""
UPDATE: .left > option:nth-of-type(2)[selected] "" => null
UPDATE: .chosen > option:nth-of-type(1)[selected] null => ""
UPDATE: .chosen > option:nth-of-type(2)[selected] "" => null
```
