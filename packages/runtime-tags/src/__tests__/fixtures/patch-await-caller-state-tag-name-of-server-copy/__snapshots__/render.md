# Render `{"promise":{},"label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
<b
  label="L"
/>
<u
  label="L"
/>
<p>
  L
</p>
```

# Update `{"promise":{"value":0},"label":"M"}`
```html
<button
  class="swap"
>
  swap
</button>
<b
  label="M"
/>
<u
  label="M"
/>
<p>
  M
</p>
```
## Change
```
UPDATE: b[label] "L" => "M"
UPDATE: u[label] "L" => "M"
UPDATE: p::text "L" => "M"
```

# Update
```js
document.querySelector("button.swap").click();
```

# Update `{"promise":{"value":0},"label":"N"}`
```html
<button
  class="swap"
>
  swap
</button>
<b
  label="N"
/>
<u
  label="N"
/>
<p>
  N
</p>
```
## Change
```
UPDATE: b[label] "M" => "N"
UPDATE: u[label] "M" => "N"
UPDATE: p::text "M" => "N"
```
