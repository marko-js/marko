# Render `{"list":[]}`
```html
<div />
```

# Update `{"list":[1]}`
```html
<div>
  Item 1
</div>
```
## Change
```
INSERT: div::text("Item "), div::text("1")
UPDATE: div::text@5 "" => "1"
```

# Update `{"list":[2,3]}`
```html
<div>
  Item 2
</div>
```
## Change
```
UPDATE: div::text@5 "1" => "2"
```
