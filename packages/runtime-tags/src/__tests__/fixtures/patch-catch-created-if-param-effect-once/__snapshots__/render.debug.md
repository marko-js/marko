# Render `{"show":true}`
```html
<button
  class="rename"
>
  rename
</button>
<p>
  ok
</p>
```

# Update `{"show":true,"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<b>
  x
</b>
<em>
  label
</em>
```
## Change
```
REMOVE: p
INSERT: b, em
UPDATE: em::text " " => "label"
```
## Console
```
LOG "effect" "label"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```
```html
<button
  class="rename"
>
  rename
</button>
<b>
  x
</b>
<em>
  label!
</em>
```
## Change
```
UPDATE: em::text "label" => "label!"
```
## Console
```
LOG "effect" "label!"
```

# Update assertEffectRuns
