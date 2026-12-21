# Render `{"label":"a","promise":{"value":2}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"label":"b","promise":{"value":2}}`

# Update
```html
<button>
  0
</button>
<div
  id="done"
>
  b0
</div>
```
## Change
```
REMOVE: em
INSERT: #done
INSERT: #done::text("b0")
UPDATE: #done::text "a0" => "b0"
```
