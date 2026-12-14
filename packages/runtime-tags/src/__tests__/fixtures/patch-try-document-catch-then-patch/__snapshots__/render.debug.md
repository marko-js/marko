# Render `{"message":"x","boom":true}`
```html
<main>
  <b>
    boom
  </b>
  <aside>
    unchanged
  </aside>
</main>
```

# Update `{"message":"y","boom":true}`
```html
<main>
  <b>
    boom
  </b>
  <aside>
    unchanged
  </aside>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > b
```

# Update `{"message":"ok"}`
```html
<main>
  <em>
    ok
  </em>
  <aside>
    unchanged
  </aside>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > em
UPDATE: main > em::text "" => "ok"
```
