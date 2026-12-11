# Render
```html
<main>
  <span>
    loading
  </span>
</main>
```

# Update
```html
<main>
  <span>
    caught
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => "errored"
UPDATE: body[class] "" => "errored"
UPDATE: body[class] "loading" => "errored"
UPDATE: body[class] "modal-open" => "errored"
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("caught")
```
