# Render `{"show":false,"fail":false,"label":"a","promise":{}}`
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

# Update `{"show":true,"fail":true,"label":"L","promise":{}}`

# Update `{"show":true,"fail":true,"label":"M","promise":{}}`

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
<b>
  M!:settled
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M!"
UPDATE: b::text@0 "L!" => "M!"
UPDATE: b::text@3 "" => "settled"
```

# Update showsLatestLabel
