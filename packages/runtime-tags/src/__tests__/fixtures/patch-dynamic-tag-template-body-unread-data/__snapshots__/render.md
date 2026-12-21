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

# Update `{"wide":false,"user":{"name":"c","email":"SECRET_c"}}`
```html
<main>
  <i>
    c
  </i>
</main>
```
## Change
```
REMOVE: main
INSERT: main
UPDATE: main > i::text " " => "c"
```
