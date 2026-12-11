# Render `{"fail":false,"label":"a","promise":{}}`
```html
<button
  class="break"
>
  break
</button>
<p>
  ok
</p>
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="break"
>
  break
</button>
<i>
  client
</i>
<b>
  client:a
</b>
```
## Change
```
REMOVE: p
INSERT: i
INSERT: b
UPDATE: b::text@0 "" => "client"
UPDATE: b::text@7 "" => "a"
```

# Update `{"fail":true,"label":"M","promise":{"value":"SECRET_c"}}`

# Update keepsTheClientError
