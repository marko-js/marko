# Render `{"open":false}`
```html
<main>
  <dialog>
    <p>
      Body
    </p>
  </dialog>
</main>
```

# Update `{"open":true}`
```html
<main>
  <dialog
    open=""
  >
    <p>
      Body
    </p>
  </dialog>
</main>
```
## Change
```
UPDATE: main > dialog[open] null => ""
```

# Update `{"open":false}`
```html
<main>
  <dialog>
    <p>
      Body
    </p>
  </dialog>
</main>
```
## Change
```
UPDATE: main > dialog[open] "" => null
```
