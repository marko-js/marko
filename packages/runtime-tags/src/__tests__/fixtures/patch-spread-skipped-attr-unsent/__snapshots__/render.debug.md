# Render `{"attrs":{"id":"SECRET_a","title":"a"}}`
```html
<div
  id="static"
  title="a"
>
  x
</div>
```

# Update `{"attrs":{"id":"SECRET_b","title":"b"}}`
```html
<div
  id="static"
  title="b"
>
  x
</div>
```
## Change
```
UPDATE: #static[title] "a" => "b"
```
