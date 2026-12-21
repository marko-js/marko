# Render `{"wide":true,"user":{"name":"a","email":"SECRET_a"}}`
```html
<main
  class="wide"
>
  <i>
    a
  </i>
</main>
```

# Update `{"wide":true,"user":{"name":"b","email":"SECRET_b"}}`
```html
<main
  class="wide"
>
  <i>
    b
  </i>
</main>
```
## Change
```
UPDATE: .wide > i::text "a" => "b"
```

# Update `{"wide":true,"href":"/c","user":{"name":"c","email":"SECRET_c"}}`
```html
<a
  class="wide"
  href="/c"
>
  <i>
    c
  </i>
</a>
```
## Change
```
REMOVE: .wide
INSERT: .wide
UPDATE: .wide[class] null => "wide"
UPDATE: .wide[href] null => "/c"
INSERT: .wide > i
UPDATE: .wide > i::text " " => "c"
```

# Update `{"wide":false,"user":{"name":"d","email":"SECRET_d"}}`
```html
<p
  open=""
>
  <i>
    d
  </i>
</p>
```
## Change
```
REMOVE: a
INSERT: p
UPDATE: p[open] null => ""
UPDATE: p > i::text " " => "d"
```
