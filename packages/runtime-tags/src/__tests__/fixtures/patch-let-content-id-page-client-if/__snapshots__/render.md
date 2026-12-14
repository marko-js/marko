# Render `{"label":"a"}`
```html
<button>
  x
</button>
<section>
  <input
    id="sM_TTA"
  />
  <label
    for="sM_TTA"
  >
    a
  </label>
</section>
```

# Update `{"label":"b"}`
```html
<button>
  x
</button>
<section>
  <input
    id="sM_TTA"
  />
  <label
    for="sM_TTA"
  >
    b
  </label>
</section>
```
## Change
```
UPDATE: section > label::text "a" => "b"
```
