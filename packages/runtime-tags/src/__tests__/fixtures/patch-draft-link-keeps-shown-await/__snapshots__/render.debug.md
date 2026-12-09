# Render `{"page":1,"status":"ready","books":{}}`
```html
<a
  href="?page=2"
>
  Next
</a>
<p>
  Page 1
</p>
<p
  class="status"
>
  ready
</p>
<ul>
  page 1 books
</ul>
```

# Update `{"page":2,"status":"ready","books":{"value":"page 2 books"}}`
```html
<a
  href="?page=3"
>
  Next
</a>
<p>
  Page 2
</p>
<p
  class="status"
>
  loading
</p>
<ul>
  page 1 books
</ul>
```
## Change
```
UPDATE: a[href] "?page=2" => "?page=3"
UPDATE: p:nth-of-type(1)::text@5 "1" => "2"
UPDATE: .status::text "ready" => "loading"
```

# Update assertHeld

# Update `{"page":2,"status":"ready","books":{"value":"page 2 books"}}`
```html
<a
  href="?page=3"
>
  Next
</a>
<p>
  Page 2
</p>
<p
  class="status"
>
  loading
</p>
<ul>
  page 2 books
</ul>
```
## Change
```
UPDATE: ul::text "page 1 books" => "page 2 books"
```

# Update
```html
<a
  href="?page=3"
>
  Next
</a>
<p>
  Page 2
</p>
<p
  class="status"
>
  ready
</p>
<ul>
  page 2 books
</ul>
```
## Change
```
UPDATE: .status::text "loading" => "ready"
```
