# Render `{"promise":{},"label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  L
</p>
<i>
  a
</i>
```

# Update `{"promise":{"value":"c"},"label":"M"}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  M
</p>
<i>
  a
</i>
```
## Change
```
UPDATE: p::text "L" => "M"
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
<p>
  M
</p>
<i>
  swapped
</i>
```
## Change
```
UPDATE: i::text "a" => "swapped"
```
