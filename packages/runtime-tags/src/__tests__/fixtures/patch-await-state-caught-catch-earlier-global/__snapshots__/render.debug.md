# Render `{"fail":false,"promise":{},"$global":{"label":"a"}}`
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

# Update `{"fail":false,"promise":{},"$global":{"label":"before","serializedGlobals":["label"]}}`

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

# Update `{"fail":true,"promise":{},"$global":{"label":"L"}}`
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

# Update `{"fail":true,"promise":{},"$global":{"label":"M"}}`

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
  L:settled
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "L"
UPDATE: b::text@2 "" => "settled"
```

# Update keepsTheCreatingPatchsGlobal
