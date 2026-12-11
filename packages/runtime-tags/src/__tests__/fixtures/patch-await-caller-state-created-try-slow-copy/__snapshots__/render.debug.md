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
<p>
  :
</p>
```
## Change
```
INSERT: p
```

# Update
```js
document.querySelector("button.swap").click();
```
