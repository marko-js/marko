# Render `{"promise":{}}`
```html
<main>
  <div
    class="ld"
  >
    <em>
      one
    </em>
  </div>
</main>
```

# Update `{"promise":{}}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > div
INSERT: main > b
```

# Update `{"promise":{}}`
```html
<main>
  <div
    class="ld"
  >
    <em>
      three
    </em>
  </div>
</main>
```
## Change
```
REMOVE: main > b
INSERT: .ld
INSERT: .ld > em
```
