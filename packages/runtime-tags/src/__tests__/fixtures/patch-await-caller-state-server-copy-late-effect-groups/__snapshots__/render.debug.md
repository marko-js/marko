# Render `{"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```

# Update `{"label":"b","promise":{"value":"c"}}`

# Update ran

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
  swapped
</p>
```
## Change
```
UPDATE: body[data-v] "a" => "swapped"
UPDATE: p::text "a" => "swapped"
```

# Update ran
