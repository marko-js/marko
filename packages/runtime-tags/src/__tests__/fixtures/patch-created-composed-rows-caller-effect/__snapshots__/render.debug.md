# Render `{"items":[]}`

# Update `{"items":[{"name":"a"},{"name":"b"}]}`
```html
<p>
  probe
</p>
<p>
  probe
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
INSERT: p:nth-of-type(2)
```
## Console
```
LOG "probe" "a"
LOG "probe" "b"
```

# Update `{"items":[{"name":"a"},{"name":"B"}]}`
## Console
```
LOG "probe" "B"
```
