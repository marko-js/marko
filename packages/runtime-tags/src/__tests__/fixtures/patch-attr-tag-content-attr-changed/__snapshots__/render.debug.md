# Render `{"y":1,"name":"a"}`
```html
<div>
  Hello a
</div>
<p>
  1
</p>
```

# Update `{"y":2,"name":"a"}`
```html
<div>
  Hello a
</div>
<p>
  2
</p>
```
## Change
```
UPDATE: p::text "1" => "2"
```

# Update `{"y":2,"name":"b"}`
```html
<div>
  Hello b
</div>
<p>
  2
</p>
```
## Change
```
UPDATE: div::text@6 "a" => "b"
```
