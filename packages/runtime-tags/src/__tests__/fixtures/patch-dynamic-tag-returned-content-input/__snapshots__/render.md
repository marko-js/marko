# Render `{"show":false,"label":"a","first":false}`

# Update `{"show":true,"label":"b","first":false}`
```html
<i />
<button>
  b
</button>
```
## Change
```
INSERT: i
INSERT: button
UPDATE: button::text " " => "b"
```

# Update `{"show":true,"label":"c","first":false}`
```html
<i />
<button>
  c
</button>
```
## Change
```
UPDATE: button::text "b" => "c"
```

# Update `{"show":true,"label":"d","first":true}`
## Change
```
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"label":"e","first":false}`
```html
<i />
<button>
  e
</button>
```
## Change
```
INSERT: i
INSERT: button
UPDATE: button::text " " => "e"
```
