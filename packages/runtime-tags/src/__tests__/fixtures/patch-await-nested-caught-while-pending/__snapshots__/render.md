# Render `{"msg":"a","outer":{"value":"o"},"inner":{"value":{}},"last":{}}`
```html
<button>
  0
</button>
<em>
  outer loading
</em>
<span
  id="last"
>
  a l
</span>
```

# Update `{"msg":"b","outer":{},"inner":{},"last":{"value":"l"}}`
```html
<button>
  0
</button>
<em>
  outer loading
</em>
<span
  id="last"
>
  b l
</span>
```
## Change
```
REMOVE: #last
INSERT: #last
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
  inner loading
</em>
<span
  id="last"
>
  b l
</span>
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
<span
  id="last"
>
  b l
</span>
```
## Change
```
REMOVE: em
INSERT: em
INSERT: em::text("inner failed")
```
