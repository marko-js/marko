# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="inc"
>
  inc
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
document.querySelector(selector).click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="inc"
>
  inc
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

# Update `{"show":true,"label":"L","promise":{}}`

# Update
```js
document.querySelector(selector).click();
```

# Update `{"show":true,"label":"M","promise":{}}`

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="inc"
>
  inc
</button>
<button
  class="settle"
>
  settle
</button>
<b>
  M1:settled
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M1"
UPDATE: b::text@3 "" => "settled"
```

# Update showsLatest
