# Render `{"label":"a","promise":{"value":2}}`
```html
<button
  class="swap"
>
  swap
</button>
<em>
  loading
</em>
```

# Update
```js
document.querySelector("button.swap").click();
```

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:client
</p>
```
## Change
```
REMOVE: em
INSERT: p
INSERT: p::text("a:")
INSERT: p::text("client")
UPDATE: p::text@2 "2" => "client"
```
