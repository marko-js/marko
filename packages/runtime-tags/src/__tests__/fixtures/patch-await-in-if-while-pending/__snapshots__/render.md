# Render `{"show":true,"msg":"a","promise":{"value":2}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"show":true,"msg":"b","promise":{"value":2}}`

# Update
```html
<button>
  0
</button>
<section>
  <div
    id="done"
  >
    b done
  </div>
</section>
```
## Change
```
REMOVE: em
INSERT: section
INSERT: #done::text("b")
UPDATE: #done::text@0 "a" => "b"
INSERT: #done::text(" done")
```
