# Render `{"items":[],"promise":{}}`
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
document.querySelector(selector).click();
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

# Update `{"items":[{"id":1,"label":"L"}],"promise":{}}`

# Update `{"items":[{"id":1,"label":"M"}],"promise":{}}`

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
  class="settle"
>
  settle
</button>
<b>
  M:settled
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M"
UPDATE: b::text@2 "" => "settled"
```

# Update showsLatest
