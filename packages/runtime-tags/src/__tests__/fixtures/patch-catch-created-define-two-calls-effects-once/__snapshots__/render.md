# Render
```html
<button
  class="rename"
>
  rename
</button>
<p>
  ok
</p>
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<i>
  x: x
</i>
<u>
  1
</u>
<u>
  2
</u>
<i>
  k: x
</i>
<u>
  1
</u>
<u>
  2
</u>
```
## Change
```
REMOVE: p
INSERT: i:nth-of-type(1), u:nth-of-type(1), u:nth-of-type(2), i:nth-of-type(2), u:nth-of-type(3), u:nth-of-type(4)
```

# Update assertEffectRuns
