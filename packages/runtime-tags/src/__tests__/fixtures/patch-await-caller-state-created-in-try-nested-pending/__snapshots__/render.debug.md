# Render `{"show":false,"label":"a","value":"a"}`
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
<i>
  a
</i>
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
<i>
  a
</i>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update watchPlaceholder

# Update `{"show":true,"label":"b","value":{"value":"SECRET_server"}}`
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
<em>
  loading
</em>
```
## Change
```
REMOVE: i
INSERT: em
UPDATE: #document-fragment > i::text "a" => "b"
```

# Update placeholderStayed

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
  b
</i>
<p>
  a
</p>
<b>
  settled
</b>
```
## Change
```
REMOVE: em
INSERT: i, p, b
```
