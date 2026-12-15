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
REMOVE: i
INSERT: i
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
REMOVE: i
INSERT: i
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
  N
</button>
<em>
  N
</em>
```
## Change
```
REMOVE: .q
REMOVE: em
REMOVE: i
INSERT: i
INSERT: .q, em
```
## Console
```
LOG "effect" "N"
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
  N!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: .q::text "N" => "N!"
```
## Console
```
LOG "effect" "N!"
```

# Update assertEffectRuns
