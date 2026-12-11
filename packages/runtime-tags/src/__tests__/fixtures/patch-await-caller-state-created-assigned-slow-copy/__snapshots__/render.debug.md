# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`

# Update
```js
document.querySelector("button.swap").click();
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  static:swapped
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "swapped"
```
