# Render `{"label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:1:L
</p>
```

# Update `{"label":"M"}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:1:M
</p>
```
## Change
```
UPDATE: p::text@4 "L" => "M"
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
  swapped:1:M
</p>
```
## Change
```
UPDATE: p::text@0 "a" => "swapped"
```

# Update `{"label":"N"}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  swapped:1:N
</p>
```
## Change
```
UPDATE: p::text@10 "M" => "N"
```
