# Render `{"msg":"a","outer":{"value":"o"},"inner":{"value":{}}}`
```html
<button>
  0
</button>
<em>
  outer loading
</em>
```

# Update `{"msg":"b","outer":{"value":"o"},"inner":{"value":"i"}}`

# Update
```html
<button>
  0
</button>
<div
  id="outer"
>
  b o
</div>
<em>
  inner loading
</em>
```
## Change
```
REMOVE: em
INSERT: #outer, em
INSERT: #outer::text("b")
UPDATE: #outer::text@0 "a" => "b"
INSERT: #outer::text(" ")
INSERT: #outer::text("o")
INSERT: em::text("inner loading")
```

# Update
```html
<button>
  0
</button>
<div
  id="outer"
>
  b o
</div>
<em>
  inner failed
</em>
```
## Change
```
REMOVE: em
INSERT: em
INSERT: em::text("inner failed")
```
