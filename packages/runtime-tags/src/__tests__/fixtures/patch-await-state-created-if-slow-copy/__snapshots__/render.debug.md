# Render `{"show":false,"start":1,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"start":2,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  :a
</button>
```
## Change
```
INSERT: .inc
UPDATE: .inc::text@1 "" => "a"
```

# Update
```js
document.querySelector("button.inc").click();
```
## Console
```
WARN "Text content of `NaN` renders as nothing; convert it to a string or number to render it."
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
<button
  class="inc"
>
  :swapped
</button>
```
## Change
```
UPDATE: .inc::text@1 "a" => "swapped"
```
