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
    done
  </span>
</main>
<div
  class="pb"
>
  early
</div>
```
## Change
```
UPDATE: body[class] "" => "modal-open"
UPDATE: body[class] "loading" => "modal-open"
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("done")
INSERT: .pb
INSERT: .pb::text("early")
```
