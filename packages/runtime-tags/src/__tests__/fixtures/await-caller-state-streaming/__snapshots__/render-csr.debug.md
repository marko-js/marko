# Render `{"label":"a","promise":{"value":2}}`
```html
<button
  class="swap"
>
  swap
</button>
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
  a:client
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "a"
UPDATE: p::text@2 "" => "client"
```

# Update `{"label":"b","promise":{"value":2}}`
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
UPDATE: p::text@0 "a" => "b"
```

# Update assertClientResult
