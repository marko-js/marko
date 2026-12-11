# Render `{"show":false,"label":"red","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"blue","promise":{"value":"SECRET_server"}}`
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
INSERT: .cM_0, p
UPDATE: .cM_0::text ".cM_0~*{--M_b0:a;}" => ".cM_0~*{--M_b0:a;--M_b1:blue;}"
UPDATE: .cM_0::text ".cM_0~*{}" => ".cM_0~*{--M_b0:a;--M_b1:blue;}"
UPDATE: p::text " " => "a"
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
UPDATE: .cM_0::text ".cM_0~*{--M_b0:a;--M_b1:blue;}" => ".cM_0~*{--M_b0:swapped;--M_b1:blue;}"
UPDATE: p::text "a" => "swapped"
```
