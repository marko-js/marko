# Render `{"label":"a","inner":{}}`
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
  a:0
</p>
<em>
  a
</em>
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
  a:0
</p>
<em>
  a
</em>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update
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
REMOVE: em
REMOVE: p
```

# Update `{"label":"b","inner":{}}`

# Update `{"label":"c","inner":{"value":"c"}}`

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
<p>
  c:42
</p>
<em>
  b
</em>
```
## Change
```
REMOVE: i
INSERT: p, i
INSERT: em
```

# Update `{"label":"c","inner":{"value":"c"}}`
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
  c:42
</p>
<em>
  c
</em>
```
## Change
```
UPDATE: em::text "b" => "c"
```
