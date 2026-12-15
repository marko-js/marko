# Render `{"promise":{"value":{}},"$global":{"data":{"filters":{"label":"a"}}}}`
```html
<i>
  wait
</i>
```

# Update `{"promise":{"value":{}},"$global":{"data":{"filters":{"label":"b"}}}}`
```html
<div>
  <button>
    b
  </button>
</div>
```
## Change
```
REMOVE: i
INSERT: div
```

# Update assertText

# Update `{"promise":{"value":{}},"$global":{"data":{"filters":{"label":"c"}}}}`
```html
<div>
  <button>
    c
  </button>
</div>
```
## Change
```
INSERT: i
REMOVE: div
REMOVE: i
INSERT: div
```

# Update assertText

# Update
```html
<div>
  <button>
    c
  </button>
</div>
```
## Change
```
INSERT: t > div > button
INSERT: t > div > button::text("a")
```
