# Render `{"failA":true,"failB":false,"label":"a","promise":{"value":"v"}}`
```html
<i>
  a
</i>
loading
```

# Update `{"failA":true,"failB":true,"label":"M","promise":{"value":"v"}}`
```html
<i>
  M
</i>
loading
```
## Change
```
UPDATE: i::text "a" => "M"
```

# Update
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
INSERT: p
REMOVE: ::text("loading")
REMOVE: p
INSERT: .q, em
INSERT: p::text("ok")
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
