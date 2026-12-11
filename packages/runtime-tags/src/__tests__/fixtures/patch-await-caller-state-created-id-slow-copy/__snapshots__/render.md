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
<label>
  a
</label>
<input />
```
## Change
```
INSERT: label, input
UPDATE: label::text " " => "a"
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
<label>
  swapped
</label>
<input />
```
## Change
```
UPDATE: label::text "a" => "swapped"
```
