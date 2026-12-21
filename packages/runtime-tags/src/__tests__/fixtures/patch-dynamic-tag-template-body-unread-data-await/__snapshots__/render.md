# Render `{"wide":true,"later":{"value":"a"},"posts":[{"id":1,"title":"a 1","notes":"SECRET_a1"},{"id":2,"title":"a 2","notes":"SECRET_a2"}]}`
```html
<main
  class="wide"
>
  <b>
    a 1
  </b>
  <b>
    a 2
  </b>
</main>
```

# Update
```html
<main
  class="wide"
>
  <b>
    a 1
  </b>
  <b>
    a 2
  </b>
</main>
<u>
  a
</u>
```
## Change
```
INSERT: u
INSERT: u::text("a")
```

# Update `{"wide":true,"later":{"value":"b"},"posts":[{"id":1,"title":"b 1","notes":"SECRET_b1"},{"id":2,"title":"b 2","notes":"SECRET_b2"}]}`
```html
<main
  class="wide"
>
  <b>
    b 1
  </b>
  <b>
    b 2
  </b>
</main>
<u>
  b
</u>
```
## Change
```
UPDATE: .wide > b:nth-of-type(1)::text "a 1" => "b 1"
UPDATE: .wide > b:nth-of-type(2)::text "a 2" => "b 2"
UPDATE: u::text "a" => "b"
```
