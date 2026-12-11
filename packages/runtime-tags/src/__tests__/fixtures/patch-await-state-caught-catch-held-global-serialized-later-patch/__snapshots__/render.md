# Render `{"fail":false,"promise":{},"$global":{"label":"a","serializedGlobals":["label"]}}`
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
<p>
  ok
</p>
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
<p>
  ok
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"fail":true,"promise":{},"$global":{"label":"L","serializedGlobals":["label"]}}`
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
REMOVE: p
```

# Update `{"fail":true,"promise":{},"$global":{"label":"M","serializedGlobals":["label"]}}`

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
UPDATE: b::text@0 "L" => "M"
UPDATE: b::text@2 "" => "settled"
```

# Update readsTheLatestGlobal
