# Render `{"msg":"a","promise":{"value":2}}`
```html
<button>
  0
</button>
<em>
  loading a
</em>
```

# Update
```html
<button>
  0
</button>
<div
  id="done"
>
  done
</div>
```
## Change
```
REMOVE: em
INSERT: #done
INSERT: #done::text("done")
```

# Update `{"msg":"b","promise":{"value":2}}`
