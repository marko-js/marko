# Render
```html
<button
  class="rename"
>
  rename
</button>
<p>
  label
</p>
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<b>
  label: x
</b>
```
## Change
```
REMOVE: p
INSERT: b
UPDATE: b::text " " => "label: x"
```
## Console
```
LOG "effect" "label: x"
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
  label!: x
</b>
```
## Change
```
UPDATE: b::text "label: x" => "label!: x"
```
## Console
```
LOG "effect" "label!: x"
```

# Update assertEffectRuns

# Update `{"error":{}}`

# Update assertEffectRuns
