# Render `{"show":false,"label":"a","promise":{},"inner":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"label":"first","promise":{},"inner":{"value":"SECRET_inner"}}`

# Update supersede

# Update `{"show":true,"label":"first","promise":{},"inner":{"value":"SECRET_inner"}}`

# Update `{"show":true,"label":"next","promise":{},"inner":{}}`

# Update
```js
document.querySelector("button.settle").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  next:settled
</p>
<b>
  inner
</b>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "next"
UPDATE: p::text@5 "" => "settled"
INSERT: b
```

# Update showsTheNext
