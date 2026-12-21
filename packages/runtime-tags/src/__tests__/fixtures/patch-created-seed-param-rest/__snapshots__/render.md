# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button
  class="row"
>
  0
</button>
<button
  class="pick"
>
  b
</button>
```
## Change
```
INSERT: .row, .pick
```

# Update
```js
d.querySelector(".row").click();
```
```html
<button
  class="row"
>
  1
</button>
<button
  class="pick"
>
  b
</button>
```
## Change
```
UPDATE: .row::text "0" => "1"
```
## Console
```
LOG 4
```

# Update
```js
d.querySelector(".pick").click();
```
## Console
```
LOG "1function"
```
