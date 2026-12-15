# Render `{"fail":false,"label":"a","same":"s","promise":{}}`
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
  a
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"fail":true,"label":"L","same":"s","promise":{}}`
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

# Update `{"fail":true,"label":"M","same":"s","promise":{}}`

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
<i
  title="M"
>
  M:settled
</i>
```
## Change
```
INSERT: i
UPDATE: i[title] "L" => "M"
UPDATE: i::text@0 "" => "M"
UPDATE: i::text@2 "" => "settled"
```
## Console
```
LOG "run" "M"
```

# Update check

# Update effects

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
<i
  title="M"
>
  M!:settled
</i>
```
## Change
```
UPDATE: i::text@0 "M" => "M!"
```
## Console
```
LOG "run" "M!"
```
