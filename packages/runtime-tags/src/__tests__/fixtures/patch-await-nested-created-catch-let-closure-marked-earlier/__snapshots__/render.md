# Render `{"failA":true,"show":false,"label":"a"}`
```html
<i>
  a
</i>
```

# Update `{"failA":true,"show":false,"label":"L"}`
```html
<i>
  L
</i>
```
## Change
```
UPDATE: i::text "a" => "L"
```

# Update `{"failA":true,"show":true,"label":"M","outer":{"value":"x"},"inner":{"value":"y"}}`
```html
<i>
  M
</i>
<button
  class="q"
>
  M
</button>
<em>
  M
</em>
```
## Change
```
INSERT: ::text("loading")
REMOVE: ::text("loading")
UPDATE: i::text "L" => "M"
INSERT: .q, em
```
## Console
```
LOG "effect" "M"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.q").click();
```
```html
<i>
  M
</i>
<button
  class="q"
>
  M!
</button>
<em>
  M
</em>
```
## Change
```
UPDATE: .q::text "M" => "M!"
```
## Console
```
LOG "effect" "M!"
```

# Update assertEffectRuns
