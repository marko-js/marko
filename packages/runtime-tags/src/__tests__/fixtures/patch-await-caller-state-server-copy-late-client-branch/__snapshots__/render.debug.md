# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"c"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
<b>
  a!
</b>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "a"
INSERT: b
UPDATE: b::text@0 "" => "a"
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
  swapped
</p>
<b>
  swapped!
</b>
```
## Change
```
UPDATE: p::text "a" => "swapped"
UPDATE: b::text@0 "a" => "swapped"
```
