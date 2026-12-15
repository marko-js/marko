# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}}}}`
```html
<div>
  <button>
    a
  </button>
</div>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b","reject":true}}}}`
```html
<div>
  <button>
    b
  </button>
</div>
```
## Change
```
REMOVE: div
INSERT: div
```
## Console
```
ERROR Error: boom
```

## Patch rejected (navigate)

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}}}}`
```html
<div>
  <button>
    c
  </button>
</div>
```
## Change
```
REMOVE: div
INSERT: div
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"d"}}}}`
```html
<div>
  <button>
    d
  </button>
</div>
```
## Change
```
REMOVE: div
INSERT: div
```
