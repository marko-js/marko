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
  :a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@1 "" => "a"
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
  :swapped
</p>
```
## Change
```
UPDATE: p::text@1 "a" => "swapped"
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
