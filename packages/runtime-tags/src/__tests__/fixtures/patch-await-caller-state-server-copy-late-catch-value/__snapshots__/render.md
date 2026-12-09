# Render `{"promise":{},"label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  L
</b>
<p>
  a
</p>
```

# Update `{"promise":{"value":"c"},"label":"L"}`

# Update `{"promise":{"value":"c"},"label":"M"}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  M
</b>
<p>
  a
</p>
```
## Change
```
UPDATE: b::text "L" => "M"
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
<b>
  M
</b>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
