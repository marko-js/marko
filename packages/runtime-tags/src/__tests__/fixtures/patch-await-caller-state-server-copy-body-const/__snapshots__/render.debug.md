# Render `{"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  A:a
</p>
```

# Update `{"label":"b","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  B:a
</p>
```
## Change
```
UPDATE: p::text@0 "A" => "B"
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
  B:swapped
</p>
```
## Change
```
UPDATE: p::text@2 "a" => "swapped"
```
