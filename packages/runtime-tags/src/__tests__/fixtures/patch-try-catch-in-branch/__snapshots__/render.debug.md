# Render `{"show":false}`
```html
<main />
```

# Update `{"show":true,"message":"ok"}`
```html
<main>
  <em>
    ok
  </em>
</main>
```
## Change
```
INSERT: main > em
```

# Update `{"show":true,"message":"x","boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > b
```

# Update `{"show":false}`
```html
<main />
```
## Change
```
REMOVE: main > b
```

# Update `{"show":true,"message":"again"}`
```html
<main>
  <em>
    again
  </em>
</main>
```
## Change
```
INSERT: main > em
```

# Update `{"show":true,"message":"y","boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > b
```

# Update `{"show":true,"message":"back"}`
```html
<main>
  <em>
    back
  </em>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > em
UPDATE: main > em::text "" => "back"
```
