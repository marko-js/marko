# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`

# Update bodyAwaitsItsFlush

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  b:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "b"
UPDATE: p::text@2 "" => "a"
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
  b:swapped
</p>
```
## Change
```
UPDATE: p::text@2 "a" => "swapped"
```
