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
<b
  data-row="1"
>
  M:settled
</b>
<b
  data-row="2"
>
  M:settled
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text@0 "" => "M"
UPDATE: b:nth-of-type(1)::text@2 "" => "settled"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@0 "" => "M"
UPDATE: b:nth-of-type(2)::text@2 "" => "settled"
```
## Console
```
LOG "M"
LOG "M"
```

# Update readsTheLatestGlobal
