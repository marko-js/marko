# Render `{"data":{}}`
```html
<button>
  add
</button>
caught
```

# Update `{"data":{},"n":1}`
```html
<button>
  add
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
