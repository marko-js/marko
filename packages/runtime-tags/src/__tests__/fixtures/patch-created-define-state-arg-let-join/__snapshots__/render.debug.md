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
<button
  class="inc"
>
  0
</button>
<em>
  q1
</em>
```
## Change
```
REMOVE: p
INSERT: .q, .inc, em
```
## Console
```
LOG "effect" 0 "q"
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
<button
  class="inc"
>
  0
</button>
<em>
  q!1
</em>
```
## Change
```
UPDATE: .q::text "q" => "q!"
UPDATE: em::text "q1" => "q!1"
```
## Console
```
LOG "effect" 0 "q!"
```

# Update assertEffectRuns
