# Render `{"items":["x","y"],"link":{"title":"a","hidden":true,"tabindex":1}}`
```html
<a
  hidden=""
  tabindex="1"
  title="a"
>
  x
</a>
<a
  hidden=""
  tabindex="1"
  title="a"
>
  y
</a>
```

# Update `{"items":["x","y"],"link":{"title":"b","hidden":true,"tabindex":1}}`
```html
<a
  hidden=""
  tabindex="1"
  title="b"
>
  x
</a>
<a
  hidden=""
  tabindex="1"
  title="b"
>
  y
</a>
```
## Change
```
UPDATE: a:nth-of-type(1)[title] "a" => "b"
UPDATE: a:nth-of-type(2)[title] "a" => "b"
```
