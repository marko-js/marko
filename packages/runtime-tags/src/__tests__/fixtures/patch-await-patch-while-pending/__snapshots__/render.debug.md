# Render `{"msg":"a","promise":{"value":2}}`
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
<div
  id="done"
>
  b done
</div>
```
## Change
```
REMOVE: em
INSERT: #done
INSERT: #done::text("b")
UPDATE: #done::text@0 "a" => "b"
INSERT: #done::text(" done")
```
