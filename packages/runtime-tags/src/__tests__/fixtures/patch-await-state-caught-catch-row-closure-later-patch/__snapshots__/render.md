# Render `{"fail":false,"items":[],"label":"a","promise":{}}`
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

# Update `{"fail":true,"items":["r1","r2"],"label":"L","promise":{}}`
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

# Update `{"fail":true,"items":["r1","r2"],"label":"M","promise":{}}`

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
  r1:M:settled
</b>
<b>
  r2:M:settled
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text@0 "" => "r1"
UPDATE: b:nth-of-type(1)::text@3 "" => "M"
UPDATE: b:nth-of-type(1)::text@3 "L" => "M"
UPDATE: b:nth-of-type(1)::text@5 "" => "settled"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@0 "" => "r2"
UPDATE: b:nth-of-type(2)::text@3 "" => "M"
UPDATE: b:nth-of-type(2)::text@3 "L" => "M"
UPDATE: b:nth-of-type(2)::text@5 "" => "settled"
```

# Update rowsShowLatestLabel
