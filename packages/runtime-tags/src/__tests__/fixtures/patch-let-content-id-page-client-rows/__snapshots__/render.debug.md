# Render `{"label":"a"}`
```html
<button>
  x
</button>
<section>
  <input
    id="sM_-0-childScope0_0-text0_0-uid"
  />
  <label
    for="sM_-0-childScope0_0-text0_0-uid"
  >
    a
  </label>
</section>
<section>
  <input
    id="sM_-1-childScope0_0-text0_0-uid"
  />
  <label
    for="sM_-1-childScope0_0-text0_0-uid"
  >
    a
  </label>
</section>
```

# Update check

# Update `{"label":"b"}`
```html
<button>
  x
</button>
<section>
  <input
    id="sM_-0-childScope0_0-text0_0-uid"
  />
  <label
    for="sM_-0-childScope0_0-text0_0-uid"
  >
    b
  </label>
</section>
<section>
  <input
    id="sM_-1-childScope0_0-text0_0-uid"
  />
  <label
    for="sM_-1-childScope0_0-text0_0-uid"
  >
    b
  </label>
</section>
```
## Change
```
UPDATE: section:nth-of-type(1) > label::text "a" => "b"
UPDATE: section:nth-of-type(2) > label::text "a" => "b"
```

# Update check
