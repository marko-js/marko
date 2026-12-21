# Render `{"href":"/a"}`
```html
<a
  href="/a"
>
  <p>
    body
  </p>
</a>
```

# Update `{"href":"/b"}`
```html
<a
  href="/b"
>
  <p>
    body
  </p>
</a>
```
## Change
```
UPDATE: a[href] "/a" => "/b"
```

# Update `{"href":"/c"}`
```html
<a
  href="/c"
>
  <p>
    body
  </p>
</a>
```
## Change
```
UPDATE: a[href] "/b" => "/c"
```
