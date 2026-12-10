# Render `{"items":[{"id":"a"},{"id":"b"}],"show":false}`
```html
<p>
  a
</p>
<p>
  b
</p>
```

# Update defineProbe

# Update `{"items":[{"id":"b"},{"id":"a"},{"id":"c"}],"show":true}`
```html
<p>
  b
</p>
<x-probe
  data-id="b"
/>
<p>
  a
</p>
<x-probe
  data-id="a"
/>
<p>
  c
</p>
<x-probe
  data-id="c"
/>
```
## Change
```
REMOVE: p
INSERT: p:nth-of-type(1)
INSERT: x-probe:nth-of-type(1)
INSERT: x-probe:nth-of-type(2)
INSERT: p:nth-of-type(3), x-probe:nth-of-type(3)
```

# Update connectedOnce
