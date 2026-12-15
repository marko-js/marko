# Render `{"label":"a","promise":{}}`
```html
<em>
  ok
</em>
```

# Update `{"label":"b","promise":{}}`
```html
<b>
  boom
</b>
```
## Change
```
REMOVE: em
INSERT: b
```
## Console
```
LOG "catch" "b!"
```

# Update `{"label":"c","promise":{}}`
```html
<b>
  boom
</b>
```
## Change
```
REMOVE: b
INSERT: b
```
## Console
```
LOG "catch" "c!"
```
