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
<b>
  a:0
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "a"
UPDATE: b::text@2 "" => "0"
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
  swapped:0
</b>
```
## Change
```
UPDATE: b::text@0 "a" => "swapped"
```
