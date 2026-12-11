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
  a:static
</b>
<p>
  outer
</p>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "a"
UPDATE: b::text@2 "" => "static"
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
  swapped:static
</b>
<p>
  outer
</p>
```
## Change
```
UPDATE: b::text@0 "a" => "swapped"
```
