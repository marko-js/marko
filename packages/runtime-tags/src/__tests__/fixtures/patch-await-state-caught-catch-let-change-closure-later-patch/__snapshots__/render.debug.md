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
  class="edit"
>
  M:settled
</button>
<i>
  M|none
</i>
```
## Change
```
INSERT: .edit, i
UPDATE: .edit::text@0 "" => "M"
UPDATE: .edit::text@0 "L" => "M"
UPDATE: .edit::text@2 "" => "settled"
UPDATE: i::text@0 "" => "M"
UPDATE: i::text@0 "L" => "M"
UPDATE: i::text@2 "" => "none"
```

# Update
```js
document.querySelector("button.edit").click();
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
  class="edit"
>
  M:settled
</button>
<i>
  M|M!
</i>
```
## Change
```
UPDATE: i::text@2 "none" => "M!"
```
