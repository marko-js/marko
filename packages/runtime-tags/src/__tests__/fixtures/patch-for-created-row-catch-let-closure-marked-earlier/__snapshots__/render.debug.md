# Render `{"failA":true,"ids":[1],"label":"a"}`
```html
<i>
  a
</i>
<p>
  ok
</p>
```

# Update `{"failA":true,"ids":[1],"label":"L"}`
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
REMOVE: i
INSERT: i
```

# Update `{"failA":true,"ids":[1,2],"label":"M"}`
```html
<i>
  M
</i>
<p>
  ok
</p>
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
<p>
  ok
</p>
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

# Update `{"failA":true,"ids":[1,2],"label":"N"}`
```html
<i>
  N
</i>
<p>
  ok
</p>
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
<p>
  ok
</p>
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
