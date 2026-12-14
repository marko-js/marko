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
<i>
  Ms:settledsettled
</i>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "Ms"
UPDATE: i::text@3 "" => "settled"
UPDATE: i::text@10 "" => "settled"
```
## Console
```
LOG "run" "Ms"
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
<i>
  Ms!:settledsettled
</i>
```
## Change
```
UPDATE: i::text@0 "Ms" => "Ms!"
```
## Console
```
LOG "run" "Ms!"
```
