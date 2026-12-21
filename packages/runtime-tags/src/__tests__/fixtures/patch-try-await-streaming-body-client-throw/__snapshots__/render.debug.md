# Render `{"msg":"a","show":false,"promise":{"value":2}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"msg":"b","show":true,"promise":{"value":2}}`

# Update
```html
<button>
  0
</button>
<section>
  <p>
    late
  </p>
</section>
```
## Change
```
REMOVE: em
INSERT: section
REMOVE: section > #done
INSERT: section > p
INSERT: #done::text(" done")
INSERT: #done::text("b")
UPDATE: #done::text@0 "a" => "b"
```
