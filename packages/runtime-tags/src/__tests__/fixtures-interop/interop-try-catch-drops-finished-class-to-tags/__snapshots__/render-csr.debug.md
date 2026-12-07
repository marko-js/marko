# Render
```html
<div
  id="class"
>
  <button>
    0
  </button>
</div>
```
## Console
```
LOG "child effect"
```

# Update
```html
caught ERROR!
```
## Change
```
REMOVE: #class
INSERT: ::text("caught "), ::text("ERROR!")
```

# Update
```html
caught ERROR!done
```
## Change
```
INSERT: ::text("done")
UPDATE: ::text@13 " " => "done"
```
