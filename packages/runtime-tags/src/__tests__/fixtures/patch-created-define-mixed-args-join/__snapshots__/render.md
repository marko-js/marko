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
<em>
  xs
</em>
<em>
  qx
</em>
```
## Change
```
REMOVE: p
INSERT: .q, em:nth-of-type(1), em:nth-of-type(2), em:nth-of-type(3)
UPDATE: em:nth-of-type(3)::text " " => "qx"
```
## Console
```
LOG "effect" "x" "s"
LOG "effect" "q" "r"
LOG "effect" "q" "x"
```

# Update assertEffectRuns

# Update `{"error":"y"}`
```html
<button
  class="q"
>
  q
</button>
<em>
  qr
</em>
<em>
  ys
</em>
<em>
  qy
</em>
```
## Change
```
UPDATE: em:nth-of-type(2)::text "xs" => "ys"
UPDATE: em:nth-of-type(3)::text "qx" => "qy"
```
## Console
```
LOG "effect" "y" "s"
LOG "effect" "q" "y"
```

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
<em>
  ys
</em>
<em>
  q!y
</em>
```
## Change
```
UPDATE: .q::text "q" => "q!"
UPDATE: em:nth-of-type(1)::text "qr" => "q!r"
UPDATE: em:nth-of-type(3)::text "qy" => "q!y"
```
## Console
```
LOG "effect" "q!" "r"
LOG "effect" "q!" "y"
```

# Update assertEffectRuns
