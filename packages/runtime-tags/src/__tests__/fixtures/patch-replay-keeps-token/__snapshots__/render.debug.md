# Render `{"show":false,"label":"a"}`
```html
<main />
```

# Update `{"show":true,"label":"b"}`
```html
<main>
  <b>
    b
  </b>
</main>
```
## Change
```
INSERT: main > b
```

# Update `{"patchResponse":{"token":"older"},"expect":["commit","applied","end"],"replay":true}`

# Update `{"show":true,"label":"c"}`
```html
<main>
  <b>
    c
  </b>
</main>
```
## Change
```
UPDATE: main > b::text "b" => "c"
```
