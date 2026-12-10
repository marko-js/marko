# Render
```html
<button
  class="rename"
>
  rename
</button>
<p>
  label
</p>
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<em>
  1
</em>
<em>
  2
</em>
```
## Change
```
REMOVE: p
INSERT: em:nth-of-type(1), em:nth-of-type(2)
```
## Console
```
LOG "effect" 1 "x"
LOG "effect" 2 "x"
```

# Update assertEffectRuns
