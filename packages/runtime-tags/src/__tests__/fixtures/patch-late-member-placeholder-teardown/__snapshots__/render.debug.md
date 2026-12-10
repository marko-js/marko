# Render `{"label":"a"}`
```html
<button>
  0
</button>
<main>
  <em>
    a
  </em>
</main>
```

# Update `{"label":"b"}`
```html
<button>
  0
</button>
<main>
  <em>
    b
  </em>
</main>
```
## Change
```
UPDATE: main > em::text "a" => "b"
```

# Update assertLiveUpdated

# Update
```html
<button>
  0
</button>
<main>
  <span>
    hi
  </span>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > span
INSERT: main > span::text("hi")
```

# Update `{"label":"c"}`

# Update assertDismissedUnchanged
