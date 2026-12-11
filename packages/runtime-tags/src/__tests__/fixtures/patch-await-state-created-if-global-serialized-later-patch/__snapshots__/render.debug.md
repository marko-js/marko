# Render `{"show":false,"promise":{},"$global":{"label":"a","serializedGlobals":["label"]}}`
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

# Update `{"show":true,"promise":{},"$global":{"label":"L","serializedGlobals":["label"]}}`

# Update `{"show":true,"promise":{},"$global":{"label":"M","serializedGlobals":["label"]}}`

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
