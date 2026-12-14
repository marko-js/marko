# Render `{"msg":"a","outer":{"value":"o"},"middle":{"value":"m"},"inner":{"value":"i"}}`
```html
<button>
  0
</button>
<em>
  outer loading
</em>
```

# Update `{"msg":"b","outer":{"value":"o"},"middle":{"value":"m"},"inner":{"value":"i"}}`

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
  middle loading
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
INSERT: em::text("middle loading")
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
<div
  id="middle"
>
  b m
</div>
<em>
  inner loading
</em>
```
## Change
```
REMOVE: em
INSERT: #middle, em
INSERT: #middle::text("b")
UPDATE: #middle::text@0 "a" => "b"
INSERT: #middle::text(" ")
INSERT: #middle::text("m")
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
<div
  id="middle"
>
  b m
</div>
<div
  id="inner"
>
  b i
</div>
```
## Change
```
REMOVE: em
INSERT: #inner
INSERT: #inner::text("b")
UPDATE: #inner::text@0 "a" => "b"
INSERT: #inner::text(" ")
INSERT: #inner::text("i")
```
