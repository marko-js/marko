# Render `{"label":"a","pending":"done"}`
```html
<button>
  edit
</button>
<p>
  a:0
</p>
```
## Console
```
LOG "a"
```

# Update `{"label":"b","pending":{"value":"done"}}`
```html
<button>
  edit
</button>
waiting
```
## Change
```
REMOVE: p
INSERT: ::text("waiting")
```

# Update supersede

# Update `{"label":"b","pending":{"value":"done"}}`

# Update `{"label":"b","pending":{"value":"done"}}`
```html
<button>
  edit
</button>
<p>
  b:0
</p>
```
## Change
```
REMOVE: ::text("waiting")
INSERT: p
```
## Console
```
LOG "b"
```

# Update `{"label":"b","pending":"done"}`

# Update `{"label":"c","pending":"done"}`
```html
<button>
  edit
</button>
<p>
  c:0
</p>
```
## Change
```
UPDATE: p::text@0 "b" => "c"
```
## Console
```
LOG "c"
```
