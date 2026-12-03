# Render `{"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update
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
## Change
```
UPDATE: body[data-v] null => "a"
INSERT: p
UPDATE: p::text " " => "a"
```

# Update `{"label":"b","promise":{}}`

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
