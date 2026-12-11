# Render `{"show":false,"promise":{},"inner":{},"slow":{}}`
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

# Update `{"show":true,"promise":{},"inner":{},"slow":{"value":"SECRET_slow"}}`

# Update abandon

# Update `{"show":true,"promise":{},"inner":{},"slow":{"value":"SECRET_slow"}}`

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
  settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "settled"
```

# Update showsTheBody
