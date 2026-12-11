# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_blue"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  red
</p>
```
## Change
```
INSERT: .cM_0, p
UPDATE: .cM_0::text ".cM_0~*{}" => ".cM_0~*{--M_b0:red;}"
UPDATE: p::text " " => "red"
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
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_b0:red;}" => ".cM_0~*{--M_b0:swapped;}"
UPDATE: p::text "red" => "swapped"
```
