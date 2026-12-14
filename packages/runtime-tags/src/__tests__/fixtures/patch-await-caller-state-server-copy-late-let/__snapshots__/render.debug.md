# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"c"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "a"
UPDATE: p::text@2 "" => "a"
```

# Update
```js
document.querySelector("button.swap").click();
```
