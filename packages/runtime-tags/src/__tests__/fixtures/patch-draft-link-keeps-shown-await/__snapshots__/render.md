# Render `{"page":1,"books":{}}`
```html
<a
  href="?page=2"
>
  Next
</a>
<p>
  Page 1
</p>
<ul>
  page 1 books
</ul>
```

# Update `{"page":2,"books":{"value":"page 2 books"}}`
```html
<a
  href="?page=3"
>
  Next
</a>
<p>
  Page 2
</p>
<ul>
  page 1 books
</ul>
```
## Change
```
UPDATE: a[href] "?page=2" => "?page=3"
UPDATE: p::text@5 "1" => "2"
```

# Update assertHeld

# Update `{"page":2,"books":{"value":"page 2 books"}}`
```html
<a
  href="?page=3"
>
  Next
</a>
<p>
  Page 2
</p>
<ul>
  page 2 books
</ul>
```
## Change
```
UPDATE: ul::text "page 1 books" => "page 2 books"
```
