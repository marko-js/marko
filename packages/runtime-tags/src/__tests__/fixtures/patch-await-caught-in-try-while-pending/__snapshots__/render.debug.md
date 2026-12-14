# Render `{"msg":"a","promise":{"value":{}}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"msg":"b","promise":{"value":2}}`

# Update
```html
<button>
  0
</button>
<section>
  <p>
    oops
  </p>
</section>
```
## Change
```
REMOVE: em
INSERT: section
INSERT: section > p
INSERT: section > p::text("oops")
```
