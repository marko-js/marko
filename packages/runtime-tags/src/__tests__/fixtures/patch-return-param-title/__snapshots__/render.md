# Render `{"on":true,"a":"a","b":0}`
```html
<i>
  a
</i>
<a />
<small>
  a
</small>
x
```

# Update `{"on":false,"a":"b","b":0}`
```html
<small>
  b
</small>
x
```
## Change
```
REMOVE: a
REMOVE: i
UPDATE: small::text "a" => "b"
```

# Update `{"on":true,"a":"c","b":1}`
```html
<i>
  c
</i>
<c />
<small>
  c
</small>
```
## Change
```
REMOVE: ::text("x")
INSERT: i
UPDATE: i::text " " => "c"
INSERT: c
UPDATE: small::text "b" => "c"
```
