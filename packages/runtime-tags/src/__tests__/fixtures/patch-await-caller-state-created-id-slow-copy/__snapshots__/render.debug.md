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
<label
  for="sM_-childScope0_0-i"
>
  a
</label>
<input
  id="sM_-childScope0_0-i"
/>
```
## Change
```
INSERT: label, #sM_-childScope0_0-i
UPDATE: label[for] null => "sM_-childScope0_0-i"
UPDATE: label::text " " => "a"
UPDATE: #sM_-childScope0_0-i[id] null => "sM_-childScope0_0-i"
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
<label
  for="sM_-childScope0_0-i"
>
  swapped
</label>
<input
  id="sM_-childScope0_0-i"
/>
```
## Change
```
UPDATE: label::text "a" => "swapped"
```
