# Render `{"show":false,"inner":{},"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"inner":{"value":"SECRET_server"},"promise":{"value":"outer"}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  a:
</b>
<p>
  outer
</p>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "a"
INSERT: p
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
  swapped:
</b>
<p>
  outer
</p>
```
## Change
```
UPDATE: b::text@0 "a" => "swapped"
```
