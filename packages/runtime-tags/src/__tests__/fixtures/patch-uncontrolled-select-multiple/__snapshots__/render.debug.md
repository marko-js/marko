# Render `{"picks":["a"]}`
```html
<form>
  <select
    class="left"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      value="b"
    >
      B
    </option>
    <option
      value="c"
    >
      C
    </option>
  </select>
  <select
    class="chosen"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      value="b"
    >
      B
    </option>
    <option
      value="c"
    >
      C
    </option>
  </select>
</form>
```

# Update `{"picks":["b"]}`
```html
<form>
  <select
    class="left"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      default-selected=""
      value="b"
    >
      B
    </option>
    <option
      value="c"
    >
      C
    </option>
  </select>
  <select
    class="chosen"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      default-selected=""
      value="b"
    >
      B
    </option>
    <option
      value="c"
    >
      C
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
select.options[2].selected = true;
select.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"picks":["a","b"]}`
```html
<form>
  <select
    class="left"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      default-selected=""
      value="b"
    >
      B
    </option>
    <option
      value="c"
    >
      C
    </option>
  </select>
  <select
    class="chosen"
    multiple=""
  >
    <option
      selected=""
      value="a"
    >
      A
    </option>
    <option
      default-selected=""
      value="b"
    >
      B
    </option>
    <option
      selected=""
      value="c"
    >
      C
    </option>
  </select>
</form>
```
## Change
```
UPDATE: .left > option:nth-of-type(1)[selected] null => ""
UPDATE: .chosen > option:nth-of-type(1)[selected] null => ""
```

# Update assertShown
