# Render `{"data":{}}`
```html
<button>
  toggle
</button>
caught
```

# Update `{"data":{},"n":1}`
```html
<button>
  toggle
</button>
caught
```
## Change
```
INSERT: p
REMOVE: ::text("caught")
REMOVE: p
INSERT: ::text("caught")
```
