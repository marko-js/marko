# Render `{"failA":true,"failB":false,"fail":false,"label":"a"}`
```html
<i>
  a
</i>
<p>
  ok
</p>
```

# Update `{"failA":true,"failB":false,"fail":false,"label":"L"}`
```html
<i>
  L
</i>
<p>
  ok
</p>
```
## Change
```
UPDATE: i::text "a" => "L"
```

# Update `{"failA":true,"failB":false,"fail":true,"label":"X"}`
## Console
```
ERROR Error: client
```

## Patch rejected (navigate)

# Update `{"failA":true,"failB":true,"fail":false,"label":"M"}`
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
REMOVE: p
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
