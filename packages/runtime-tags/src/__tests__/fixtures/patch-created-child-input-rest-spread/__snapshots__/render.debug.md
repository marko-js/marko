# Render `{"on":false,"as":"div","id":"a","title":"t"}`

# Update `{"on":true,"as":"div","id":"a","title":"t"}`
```html
<div
  class="foo"
  id="a"
  title="t"
>
  Div
</div>
```
## Change
```
INSERT: #a
UPDATE: #a[class] null => "foo"
UPDATE: #a[id] null => "a"
UPDATE: #a[title] null => "t"
INSERT: #a::text("default")
REMOVE: #a::text("default")
INSERT: #a::text("Div")
```

# Update `{"on":true,"as":"span","id":"b","title":"t2"}`
```html
<span
  class="foo"
  id="b"
  title="t2"
>
  Div
</span>
```
## Change
```
REMOVE: #a
INSERT: #b
UPDATE: #b[class] null => "foo"
UPDATE: #b[id] null => "b"
UPDATE: #b[title] null => "t2"
INSERT: #b::text("Div")
```
