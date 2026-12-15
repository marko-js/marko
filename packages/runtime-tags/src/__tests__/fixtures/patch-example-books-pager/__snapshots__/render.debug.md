# Render `{"page":1}`
```html
<a
  href="?page=2"
>
  Next
</a>
<p>
  Page 1
</p>
```

# Update `{"page":2}`
```html
<a
  href="?page=3"
>
  Next
</a>
<p
  class="pending"
>
  Page 2
</p>
```
## Change
```
UPDATE: a[href] "?page=2" => "?page=3"
UPDATE: .pending[class] null => "pending"
UPDATE: .pending::text@5 "1" => "2"
```

# Update
```html
<a
  href="?page=3"
>
  Next
</a>
<p
  class=""
>
  Page 2
</p>
```
## Change
```
UPDATE: p[class] "pending" => ""
```

# Update assertShown

# Update `{"page":3}`
```html
<a
  href="?page=4"
>
  Next
</a>
<p
  class="pending"
>
  Page 3
</p>
```
## Change
```
UPDATE: a[href] "?page=3" => "?page=4"
UPDATE: .pending[class] "" => "pending"
UPDATE: .pending::text@5 "2" => "3"
```

# Update
```html
<a
  href="?page=4"
>
  Next
</a>
<p
  class=""
>
  Page 3
</p>
```
## Change
```
UPDATE: p[class] "pending" => ""
```

# Update assertShown
