# Render `{"fail":false,"label":"a","$global":{"label":"a","serializedGlobals":["label"]},"promise":{}}`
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
  a
</p>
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
<p>
  a
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"fail":true,"label":"L","$global":{"label":"L","serializedGlobals":["label"]},"promise":{}}`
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

# Update `{"fail":true,"label":"M","$global":{"label":"M","serializedGlobals":["label"]},"promise":{}}`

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
<i>
  M:M:settled
</i>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "M"
UPDATE: i::text@0 "L" => "M"
UPDATE: i::text@2 "" => "M"
UPDATE: i::text@4 "" => "settled"
```

# Update showsInner
