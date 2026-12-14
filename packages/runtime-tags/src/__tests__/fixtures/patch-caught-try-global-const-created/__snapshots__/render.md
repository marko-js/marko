# Render `{"$global":{"data":{"filters":{"fail":false,"label":"a"}}}}`
```html
<p>
  ok
</p>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}}}}`
```html
<div>
  <button>
    b
  </button>
</div>
```
## Change
```
REMOVE: p
INSERT: div
```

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
