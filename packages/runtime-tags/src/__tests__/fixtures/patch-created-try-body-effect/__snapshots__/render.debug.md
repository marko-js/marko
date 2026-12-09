# Render `{"show":false}`

# Update `{"show":true}`
```html
<p>
  caught
</p>
<p>
  placeholder
</p>
```
## Change
```
INSERT: p:nth-of-type(1), p:nth-of-type(2)
```
## Console
```
LOG "caught body setup"
LOG "placeholder body setup"
```
