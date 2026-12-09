# Render `{"note":"a","v":{"value":"x"},"w":"w1"}`

# Update
```html
<em>
  a x
</em>
w1
```
## Change
```
INSERT: em
INSERT: em::text("a")
INSERT: em::text(" ")
INSERT: em::text("x")
INSERT: ::text("w1")
```

# Update `{"note":"b","v":{"value":"y"},"w":"w2"}`
```html
<em>
  b y
</em>
w2
```
## Change
```
UPDATE: em::text@0 "a" => "b"
UPDATE: em::text@2 "x" => "y"
UPDATE: ::text "w1" => "w2"
```
