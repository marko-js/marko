# Render `{"on":true,"href":"/a","user":{}}`
```html
<a
  href="/a"
>
  <b>
    a
  </b>
</a>
```

# Update `{"on":true,"href":"/b","user":{}}`
```html
<a
  href="/b"
>
  <b>
    b
  </b>
</a>
```
## Change
```
UPDATE: a[href] "/a" => "/b"
UPDATE: a > b::text "a" => "b"
```

# Update `{"on":true,"href":"/c","user":{}}`
```html
<a
  href="/c"
>
  <b>
    c
  </b>
</a>
```
## Change
```
UPDATE: a[href] "/b" => "/c"
UPDATE: a > b::text "b" => "c"
```
