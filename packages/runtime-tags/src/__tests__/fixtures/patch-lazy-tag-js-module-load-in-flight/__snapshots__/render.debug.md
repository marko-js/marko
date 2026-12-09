# Render `{"show":true,"label":"a"}`
```html
<button
  class="other"
>
  a:0
</button>
<section>
  <h2>
    a
  </h2>
  <button
    class="lazy"
  >
    0
  </button>
  <p
    class="note"
  >
    static
  </p>
</section>
```

# Update `{"show":true,"label":"b"}`

# Update assertFlushWaits

# Update
```html
<button
  class="other"
>
  b:0
</button>
<section>
  <h2>
    b
  </h2>
  <button
    class="lazy"
  >
    0
  </button>
  <p
    class="note"
  >
    static
  </p>
</section>
```
## Change
```
UPDATE: .other::text@0 "a" => "b"
UPDATE: section > h2::text "a" => "b"
```

# Update Release

# Update `{"show":true,"label":"c"}`
```html
<button
  class="other"
>
  c:0
</button>
<section>
  <h2>
    c
  </h2>
  <button
    class="lazy"
  >
    0
  </button>
  <p
    class="note"
  >
    static
  </p>
</section>
```
## Change
```
UPDATE: .other::text@0 "b" => "c"
UPDATE: section > h2::text "b" => "c"
```
