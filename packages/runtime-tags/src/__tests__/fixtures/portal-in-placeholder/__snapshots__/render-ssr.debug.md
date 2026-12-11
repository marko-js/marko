# Render
```html
<main>
  <span>
    placeholder
  </span>
</main>
<div
  class="loading-banner"
>
  Loading...
</div>
```

# Update
```html
<main>
  <span>
    Loaded
  </span>
</main>
<div
  class="loaded-banner"
>
  Loaded
</div>
```
## Change
```
UPDATE: body[class] "" => "is-loaded"
UPDATE: body[class] "is-loading" => "is-loaded"
UPDATE: body[data-status] "loading" => "ready"
UPDATE: body[data-status] null => "ready"
UPDATE: body[style] "" => "--phase: 1;"
UPDATE: body[style] "--phase: 0;" => "--phase: 1;"
REMOVE: div
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("Loaded")
INSERT: .loaded-banner
INSERT: .loaded-banner::text("Loaded")
```
