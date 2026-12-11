# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="q"
>
  k:a
</button>
```
## Change
```
INSERT: .q
UPDATE: .q::text@0 "" => "k"
UPDATE: .q::text@2 "" => "a"
```

# Update
```js
document.querySelector("button.q").click();
```
```html
<button
  class="q"
>
  k!:a
</button>
```
## Change
```
UPDATE: .q::text@0 "k" => "k!"
```
