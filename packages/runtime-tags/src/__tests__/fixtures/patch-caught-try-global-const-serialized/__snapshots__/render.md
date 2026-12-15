# Render `{"$global":{"fail":true,"label":"a","serializedGlobals":["label"]}}`
```html
<div>
  <button>
    a
  </button>
</div>
```

# Update `{"$global":{"fail":true,"label":"b","serializedGlobals":["label"]}}`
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

# Update `{"$global":{"fail":true,"label":"c","serializedGlobals":["label"]}}`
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
