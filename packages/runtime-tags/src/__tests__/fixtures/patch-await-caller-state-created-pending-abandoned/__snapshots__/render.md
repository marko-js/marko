# Render `{"show":false,"promise":{},"inner":{}}`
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

# Update `{"show":true,"promise":{},"inner":{"value":"SECRET_inner"}}`

# Update abandon

# Update `{"show":true,"promise":{},"inner":{"value":"SECRET_inner"}}`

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
  static:settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "settled"
```

# Update showsItsEntries
