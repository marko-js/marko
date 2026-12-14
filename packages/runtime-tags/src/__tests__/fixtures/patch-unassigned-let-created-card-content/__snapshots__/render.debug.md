# Render `{"on":false,"n":"a"}`
```html
<main>
  <div
    n="a"
  />
</main>
```

# Update `{"on":true,"n":"a"}`
```html
<main>
  <div>
    <b>
      a
    </b>
  </div>
</main>
```
## Change
```
REMOVE: main > div
INSERT: main > div
INSERT: main > div > b
UPDATE: main > div > b::text " " => "a"
```
