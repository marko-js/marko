# Render `{"fail":false,"label":"a","promise":{}}`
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

# Update `{"fail":true,"label":"L","promise":{}}`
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
  L
</i>
```
## Change
```
REMOVE: p
INSERT: i
```

# Update `{"fail":true,"label":"M","promise":{"value":"SECRET_c"}}`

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
<i>
  L
</i>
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

# Update setsUpWithTheCaughtError
