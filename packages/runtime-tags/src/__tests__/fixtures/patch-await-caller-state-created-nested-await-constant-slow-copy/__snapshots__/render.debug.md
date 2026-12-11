# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  inner:static
</b>
<p>
  a
</p>
```
## Change
```
INSERT: b
INSERT: p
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
<b>
  inner:static
</b>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
