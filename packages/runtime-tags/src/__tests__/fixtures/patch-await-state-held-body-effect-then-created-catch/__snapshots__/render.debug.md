# Render `{"failA":false,"failB":false,"label":"a","promise":{}}`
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
<p>
  ok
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
<p>
  ok
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"failA":true,"failB":false,"label":"L","promise":{}}`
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
REMOVE: p
```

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
  L:settled
</i>
<p>
  ok
</p>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "L"
UPDATE: i::text@2 "" => "settled"
```
## Console
```
LOG "body effect" "L"
```

# Update `{"failA":true,"failB":true,"label":"M","promise":{}}`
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
  M:settled
</i>
<b>
  M
</b>
```
## Change
```
REMOVE: p
UPDATE: i::text@0 "L" => "M"
INSERT: b
```
## Console
```
LOG "catch effect" "M"
LOG "body effect" "M"
```
