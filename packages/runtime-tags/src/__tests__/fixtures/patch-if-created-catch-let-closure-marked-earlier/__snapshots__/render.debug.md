# Render `{"failA":true,"failB":true,"show":false,"label":"a"}`
```html
<i>
  a
</i>
```

# Update `{"failA":true,"failB":true,"show":false,"label":"L"}`
```html
<i>
  L
</i>
```
## Change
```
UPDATE: i::text "a" => "L"
```

# Update `{"failA":true,"failB":true,"show":true,"label":"M"}`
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

# Update `{"failA":true,"failB":true,"show":true,"label":"N"}`
```html
<i>
  N
</i>
<button
  class="q"
>
  M!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: i::text "M" => "N"
UPDATE: em::text "M" => "N"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.q").click();
```
```html
<i>
  N
</i>
<button
  class="q"
>
  M!!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: .q::text "M!" => "M!!"
```
## Console
```
LOG "effect" "M!!"
```

# Update assertEffectRuns
