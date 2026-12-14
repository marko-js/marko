# Render `{"show":true,"label":"one","a":{}}`
```html
<main>
  <b>
    a1
  </b>
  <span>
    one
  </span>
</main>
```

# Update `{"show":true,"label":"two","a":{"value":"a2"}}`
```html
<main>
  <i>
    loading
  </i>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > span
INSERT: main > i
UPDATE: #document-fragment > span::text "one" => "two"
```

# Update supersede

# Update `{"show":true,"label":"two","a":{"value":"a2"}}`

# Update `{"show":false,"label":"three"}`
```html
<main>
  <span>
    three
  </span>
</main>
```
## Change
```
REMOVE: main > i
INSERT: main > span
```
