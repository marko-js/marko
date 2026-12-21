# Render `{"a":true,"label":"one"}`
```html
<button>
  toggle
</button>
<b>
  local
</b>
```

# Update `{"a":true,"label":"two"}`
```html
<button>
  toggle
</button>
<b>
  local
</b>
<em>
  two
</em>
```
## Change
```
INSERT: em
```

# Update `{"a":false,"label":"three"}`
```html
<button>
  toggle
</button>
<b>
  local
</b>
<b>
  three
</b>
```
## Change
```
REMOVE: em
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "three"
```

# Update `{"a":true,"label":"two"}`
```html
<button>
  toggle
</button>
<b>
  local
</b>
<em>
  two
</em>
```
## Change
```
REMOVE: b
INSERT: em
```
