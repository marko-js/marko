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
<em>
  qr
</em>
```
## Change
```
REMOVE: p
INSERT: .q, em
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
<em>
  q!r
</em>
```
## Change
```
UPDATE: .q::text "q" => "q!"
UPDATE: em::text "qr" => "q!r"
```
## Console
```
LOG "effect" "q!" "r"
```

# Update assertEffectRuns
