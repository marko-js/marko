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
<button
  class="settle2"
  disabled=""
>
  settle inner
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
<button
  class="settle2"
>
  settle inner
</button>
<p>
  a
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
UPDATE: .settle2[disabled] "" => null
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
<button
  class="settle2"
>
  settle inner
</button>
```
## Change
```
REMOVE: p
```

# Update `{"fail":true,"label":"M","promise":{}}`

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
<button
  class="settle2"
>
  settle inner
</button>
<i>
  M:settled
</i>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "M"
UPDATE: i::text@0 "L" => "M"
UPDATE: i::text@2 "" => "settled"
```

# Update outerShowsLatestLabel

# Update
```js
document.querySelector("button.settle2").click();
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
<button
  class="settle2"
>
  settle inner
</button>
<i>
  M:settled
</i>
<b>
  M:inner
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M"
UPDATE: b::text@0 "L" => "M"
UPDATE: b::text@2 "" => "inner"
```

# Update innerShowsLatestLabel
