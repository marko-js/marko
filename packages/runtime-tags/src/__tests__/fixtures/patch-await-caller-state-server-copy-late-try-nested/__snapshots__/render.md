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
<i>
  L
</i>
<p>
  a
</p>
```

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
<i>
  M
</i>
<p>
  a
</p>
```
## Change
```
UPDATE: b::text "L" => "M"
UPDATE: i::text "L" => "M"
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
<i>
  M
</i>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
