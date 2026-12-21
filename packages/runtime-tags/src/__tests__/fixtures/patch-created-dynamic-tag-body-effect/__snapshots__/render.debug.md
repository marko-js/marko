# Render `{"tag":"div"}`
```html
<div>
   body
</div>
```
## Console
```
LOG "body setup"
```

# Update `{"tag":null}`
```html
body
```
## Change
```
REMOVE: div
INSERT: ::text(" body")
```
## Console
```
LOG "body setup"
```

# Update `{"tag":"section"}`
```html
<section>
   body
</section>
```
## Change
```
REMOVE: ::text(" body")
INSERT: section
```
## Console
```
LOG "body setup"
```

# Update `{"tag":"section"}`
