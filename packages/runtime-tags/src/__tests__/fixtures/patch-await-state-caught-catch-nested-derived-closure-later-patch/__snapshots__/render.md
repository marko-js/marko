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
<button
  class="settle2"
>
  settle inner
</button>
<p>
  ok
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
<button
  class="settle2"
>
  settle inner
</button>
<i>
  L?:settled
</i>
<u>
  L?
</u>
```
## Change
```
INSERT: i, u
UPDATE: i::text@0 "" => "L?"
UPDATE: i::text@3 "" => "settled"
UPDATE: u::text " " => "L?"
```
## Console
```
LOG "try effect" "L?"
```

# Update `{"fail":true,"label":"M","promise":{}}`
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
  M?:settled
</i>
<u>
  M?
</u>
```
## Change
```
UPDATE: i::text@0 "L?" => "M?"
UPDATE: u::text "L?" => "M?"
```
## Console
```
LOG "try effect" "M?"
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
<button
  class="settle2"
>
  settle inner
</button>
<i>
  M?:settled
</i>
<u>
  M?
</u>
<b>
  M?:inner
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M?"
UPDATE: b::text@0 "L?" => "M?"
UPDATE: b::text@3 "" => "inner"
```
## Console
```
LOG "inner effect" "M?"
```

# Update showsLatest
