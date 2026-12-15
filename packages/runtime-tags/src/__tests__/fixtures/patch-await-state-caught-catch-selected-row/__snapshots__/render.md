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
```
## Change
```
REMOVE: p
```

# Update `{"fail":true,"label":"M","promise":{}}`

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
  class=""
  data-k="L"
>
  off
</i>
<i
  class="on"
  data-k="M"
>
  on
</i>
```
## Change
```
INSERT: i:nth-of-type(1)
UPDATE: i:nth-of-type(1)[class] "on" => ""
UPDATE: i:nth-of-type(1)::text "on" => "off"
INSERT: .on
UPDATE: .on[class] null => "on"
UPDATE: .on::text "off" => "on"
```

# Update check
