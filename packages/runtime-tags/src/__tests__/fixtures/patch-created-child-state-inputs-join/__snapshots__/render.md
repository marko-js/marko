# Render
```html
<p>
  ok
</p>
```

# Update `{"error":"x"}`
```html
<button
  class="q"
>
  q
</button>
```
## Change
```
REMOVE: p
INSERT: .q
```
## Console
```
LOG "effect" "q" "r"
```

# Update assertEffectRuns

# Update `{"error":"y"}`

# Update assertEffectRuns

# Update
```js
document.querySelector("button.q").click();
```
```html
<button
  class="q"
>
  q!
</button>
```
## Change
```
UPDATE: .q::text "q" => "q!"
```
## Console
```
LOG "effect" "q!" "r"
```

# Update assertEffectRuns
