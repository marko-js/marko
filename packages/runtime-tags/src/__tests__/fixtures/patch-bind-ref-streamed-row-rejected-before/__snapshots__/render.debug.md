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
```html
<button
  class="hold"
>
  hold A2
</button>
<button
  class="hold"
>
  hold B2
</button>
<button
  class="call"
>
  none
</button>
```
## Change
```
REMOVE: strong
INSERT: button:nth-of-type(1), button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<button
  class="hold"
>
  hold A2
</button>
<button
  class="hold"
>
  hold B2
</button>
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
