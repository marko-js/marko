# Render `{"items":{"value":{}}}`
```html
<em>
  loading
</em>
<button
  class="call"
>
  none
</button>
```

# Update
```html
<strong>
  lost
</strong>
<button
  class="call"
>
  none
</button>
```
## Change
```
REMOVE: em
INSERT: strong
INSERT: strong::text("lost")
```

# Update `{"items":{}}`

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<strong>
  lost
</strong>
<button
  class="call"
>
  nothing held
</button>
```
## Change
```
UPDATE: .call::text "none" => "nothing held"
```

# Update assertCalledText
