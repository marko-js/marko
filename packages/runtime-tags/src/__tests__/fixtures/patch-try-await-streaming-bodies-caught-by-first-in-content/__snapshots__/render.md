# Render `{"msg":"a","show":false,"promise":{"value":2},"promise2":{"value":4}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"msg":"b","show":true,"promise":{"value":2},"promise2":{"value":4}}`

# Update
```html
<button>
  0
</button>
<section>
  <p>
    first
  </p>
</section>
```
## Change
```
REMOVE: em
INSERT: section
REMOVE: section > #first
REMOVE: section > #second
INSERT: section > p
INSERT: #first::text("b")
INSERT: #second::text("a")
UPDATE: #first::text "a" => "b"
```
