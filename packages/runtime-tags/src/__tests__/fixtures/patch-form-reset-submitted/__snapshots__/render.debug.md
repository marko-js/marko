# Render `{"plain":"p1","wrapped":"w1","text":"t1","agree":false,"size":"s","color":"red","note":"n1"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p1"
  />
  <input
    name="wrapped"
    value="w1"
  />
  <input
    name="wagree"
    type="checkbox"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="text"
    value="t1"
  />
  <input
    name="agree"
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
  <select
    name="color"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="note"
    value="n1"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  t1  s red n1
</p>
```

# Update
```js
for (const name of ["plain", "wrapped", "text", "note"]) {
  const el = field(document, name);
  el.value = name + " typed";
  fire(el, "input");
}
for (const prefix of ["", "w"]) {
  field(document, prefix + "agree").click();
  document
    .querySelector(`[name=${prefix}size][value=m]`) 
    .click();
  const select = document.querySelector(
    `[name=${prefix}color]`,
  );
  select.value = "blue";
  fire(select, "input");
}
```
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="p1"
    name="plain"
    value="plain typed"
  />
  <input
    default-value="w1"
    name="wrapped"
    value="wrapped typed"
  />
  <input
    checked=""
    name="wagree"
    type="checkbox"
  />
  <input
    default-checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      default-selected=""
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    default-value="t1"
    name="text"
    value="text typed"
  />
  <input
    checked=""
    name="agree"
    type="checkbox"
  />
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
  <select
    name="color"
  >
    <option
      default-selected=""
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    default-value="n1"
    name="note"
    value="note typed"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  text typed true m blue note typed
</p>
```
## Change
```
UPDATE: p::text@0 "t1" => "text typed"
UPDATE: p::text@11 "" => "true"
UPDATE: p::text@16 "s" => "m"
UPDATE: p::text@18 "red" => "blue"
UPDATE: p::text@23 "n1" => "note typed"
```

# Update `{"plain":"p2","wrapped":"w2","text":"t1","agree":false,"size":"s","color":"red","note":"n2"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p2"
  />
  <input
    name="wrapped"
    value="w2"
  />
  <input
    name="wagree"
    type="checkbox"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="text"
    value="text typed"
  />
  <input
    checked=""
    name="agree"
    type="checkbox"
  />
  <input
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
  <select
    name="color"
  >
    <option
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="note"
    value="note typed"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  text typed true m blue note typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[value] "p1" => "p2"
UPDATE: form > input:nth-of-type(2)[value] "w1" => "w2"
UPDATE: form > input:nth-of-type(6)[value] "t1" => "text typed"
UPDATE: form > input:nth-of-type(7)[checked] null => ""
UPDATE: form > input:nth-of-type(8)[checked] "" => null
UPDATE: form > input:nth-of-type(9)[checked] null => ""
UPDATE: form > select:nth-of-type(2) > option:nth-of-type(1)[selected] "" => null
UPDATE: form > select:nth-of-type(2) > option:nth-of-type(2)[selected] null => ""
UPDATE: form > input:nth-of-type(10)[value] "n1" => "note typed"
```

# Update assertShown

# Update
```js
const el = field(document, "plain");
el.value = "plain again";
fire(el, "input");
```

# Update `{"plain":"p3","wrapped":"w3","text":"t1","agree":false,"size":"s","color":"red","note":"n3"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="p3"
    name="plain"
    value="plain again"
  />
  <input
    default-value="w3"
    name="wrapped"
    value="w2"
  />
  <input
    name="wagree"
    type="checkbox"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="text"
    value="text typed"
  />
  <input
    checked=""
    name="agree"
    type="checkbox"
  />
  <input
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
  <select
    name="color"
  >
    <option
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="note"
    value="note typed"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  text typed true m blue note typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[value] "p2" => "p3"
UPDATE: form > input:nth-of-type(2)[value] "w2" => "w3"
```

# Update assertShown

# Update
```js
for (const name of ["text", "note"]) {
  const el = field(document, name);
  el.value = name + " again";
  fire(el, "input");
}
```
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="p3"
    name="plain"
    value="plain again"
  />
  <input
    default-value="w3"
    name="wrapped"
    value="w2"
  />
  <input
    name="wagree"
    type="checkbox"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    default-value="text typed"
    name="text"
    value="text again"
  />
  <input
    checked=""
    name="agree"
    type="checkbox"
  />
  <input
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
  <select
    name="color"
  >
    <option
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    default-value="note typed"
    name="note"
    value="note again"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  text again true m blue note again
</p>
```
## Change
```
UPDATE: p::text@0 "text typed" => "text again"
UPDATE: p::text@23 "note typed" => "note again"
```

# Update
```js
document.querySelector("[type=reset]").click();
```

# Update
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p3"
  />
  <input
    name="wrapped"
    value="w3"
  />
  <input
    name="wagree"
    type="checkbox"
  />
  <input
    checked=""
    name="wsize"
    type="radio"
    value="s"
  />
  <input
    name="wsize"
    type="radio"
    value="m"
  />
  <select
    name="wcolor"
  >
    <option
      selected=""
      value="red"
    >
      red
    </option>
    <option
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    name="text"
    value="text typed"
  />
  <input
    checked=""
    name="agree"
    type="checkbox"
  />
  <input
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
  <select
    name="color"
  >
    <option
      value="red"
    >
      red
    </option>
    <option
      selected=""
      value="blue"
    >
      blue
    </option>
  </select>
  <input
    default-value="note typed"
    name="note"
    value="n3"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  text typed true m blue n3
</p>
```
## Change
```
UPDATE: p::text@0 "text again" => "text typed"
UPDATE: p::text@23 "note again" => "n3"
UPDATE: p::text@23 "note typed" => "n3"
```

# Update assertShown
