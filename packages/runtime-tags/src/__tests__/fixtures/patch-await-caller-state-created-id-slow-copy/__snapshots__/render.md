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
  for="sM_TA"
>
  a
</label>
<input
  id="sM_TA"
/>
```
## Change
```
INSERT: label, #sM_TA
UPDATE: label[for] null => "sM_TA"
UPDATE: label::text " " => "a"
UPDATE: #sM_TA[id] null => "sM_TA"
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
  for="sM_TA"
>
  swapped
</label>
<input
  id="sM_TA"
/>
```
## Change
```
UPDATE: label::text "a" => "swapped"
```
