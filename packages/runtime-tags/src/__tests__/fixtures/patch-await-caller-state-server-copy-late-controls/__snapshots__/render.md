# Render `{"promise":{},"label":"L","on":false}`
```html
<button
  class="swap"
>
  swap
</button>
<input
  class="v"
  value="L"
/>
<input
  class="c"
  type="checkbox"
/>
<textarea>
  L
</textarea>
<select>
  <option
    default-selected=""
    value="L"
  >
    L
  </option>
  <option
    selected=""
    value="L"
  >
    L
  </option>
</select>
<p>
  a
</p>
```

# Update `{"promise":{"value":"c"},"label":"M","on":true}`
```html
<button
  class="swap"
>
  swap
</button>
<input
  class="v"
  default-value="M"
  value="L"
/>
<input
  class="c"
  default-checked=""
  type="checkbox"
/>
<textarea
  default-value="M"
>
  L
</textarea>
<select>
  <option
    value="L"
  >
    L
  </option>
  <option
    selected=""
    value="M"
  >
    M
  </option>
</select>
<p>
  a
</p>
```
## Change
```
UPDATE: .v[value] "L" => "M"
UPDATE: .c[checked] null => ""
REMOVE: textarea::text("L")
INSERT: textarea::text("M")
UPDATE: select > option:nth-of-type(1)[selected] "" => null
UPDATE: select > option:nth-of-type(2)[value] "L" => "M"
UPDATE: select > option:nth-of-type(2)::text "L" => "M"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<input
  class="v"
  default-value="M"
  value="L"
/>
<input
  class="c"
  default-checked=""
  type="checkbox"
/>
<textarea
  default-value="M"
>
  L
</textarea>
<select>
  <option
    value="L"
  >
    L
  </option>
  <option
    selected=""
    value="M"
  >
    M
  </option>
</select>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
