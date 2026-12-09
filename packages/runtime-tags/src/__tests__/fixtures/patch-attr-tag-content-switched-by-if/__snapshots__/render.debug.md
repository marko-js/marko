# Render `{"x":true,"name":"a"}`
```html
Hello a
<div>
  1
</div>
```

# Update `{"x":false,"name":"b"}`
```html
Goodbye
<div>
  2
</div>
```
## Change
```
REMOVE: ::text("Hello ")
REMOVE: ::text("a")
INSERT: ::text("Goodbye")
UPDATE: div::text "1" => "2"
```

# Update `{"x":true,"name":"c"}`
```html
Hello c
<div>
  1
</div>
```
## Change
```
REMOVE: ::text("Goodbye")
INSERT: ::text("Hello "), ::text("c")
UPDATE: ::text@6 "" => "c"
UPDATE: div::text "2" => "1"
```
