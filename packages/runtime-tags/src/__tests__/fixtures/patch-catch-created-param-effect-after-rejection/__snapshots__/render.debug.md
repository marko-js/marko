# Render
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

# Update `{"fail":true,"error":{}}`
## Console
```
ERROR Error: client
```

## Patch rejected (navigate)

# Update assertEffectRuns

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<em>
  label
</em>
```
## Change
```
REMOVE: p
INSERT: em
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
