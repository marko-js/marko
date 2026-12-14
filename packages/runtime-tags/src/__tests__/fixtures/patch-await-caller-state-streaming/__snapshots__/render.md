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

# Update `{"label":"b","promise":{"value":2}}`

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  b:client
</p>
```
## Change
```
REMOVE: em
INSERT: p
INSERT: p::text("b")
UPDATE: p::text@0 "a" => "b"
INSERT: p::text(":")
INSERT: p::text("client")
UPDATE: p::text@2 "2" => "client"
```

# Update assertClientResult
