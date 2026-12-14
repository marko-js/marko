# Render `{"show":false,"title":"a"}`
```html
<main />
```

# Update `{"show":true,"title":"b"}`
```html
<main
  data-label="b!"
>
  <p>
    shown
  </p>
</main>
```
## Change
```
UPDATE: main[data-label] null => "b!"
INSERT: main > p
```

# Update `{"show":true,"title":"c"}`
```html
<main
  data-label="c!"
>
  <p>
    shown
  </p>
</main>
```
## Change
```
UPDATE: main[data-label] "b!" => "c!"
```
