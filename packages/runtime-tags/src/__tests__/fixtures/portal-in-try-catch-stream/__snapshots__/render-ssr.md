# Render
```html
<main />
```

# Update
```html
<main>
  <p>
    Caught: boom
  </p>
</main>
<div
  class="caught-banner"
>
  boom
</div>
```
## Change
```
UPDATE: body[class] "" => "caught"
UPDATE: body[class] "tentative" => "caught"
UPDATE: body[data-state] "trying" => "error"
UPDATE: body[data-state] null => "error"
UPDATE: body[style] "" => "color: blue;"
UPDATE: body[style] "color: red;" => "color: blue;"
INSERT: main > p
INSERT: main > p::text("Caught: boom")
INSERT: .caught-banner
INSERT: .caught-banner::text("boom")
```
