# Render `{"title":"a","posts":[{"id":1,"title":"a 1","notes":"SECRET_a1"},{"id":2,"title":"a 2","notes":"SECRET_a2"}]}`
```html
<div
  class="a"
>
  <b>
    a 1
  </b>
  <b>
    a 2
  </b>
</div>
```

# Update `{"title":"b","posts":[{"id":1,"title":"b 1","notes":"SECRET_b1"},{"id":2,"title":"b 2","notes":"SECRET_b2"}]}`
```html
<div
  class="b"
>
  <b>
    b 1
  </b>
  <b>
    b 2
  </b>
</div>
```
## Change
```
UPDATE: .b[class] "a" => "b"
UPDATE: .b > b:nth-of-type(1)::text "a 1" => "b 1"
UPDATE: .b > b:nth-of-type(2)::text "a 2" => "b 2"
```

# Update `{"title":"c","posts":[{"id":1,"title":"c 1","notes":"SECRET_c1"},{"id":2,"title":"c 2","notes":"SECRET_c2"}]}`
```html
<div
  class="c"
>
  <b>
    c 1
  </b>
  <b>
    c 2
  </b>
</div>
```
## Change
```
UPDATE: .c[class] "b" => "c"
UPDATE: .c > b:nth-of-type(1)::text "b 1" => "c 1"
UPDATE: .c > b:nth-of-type(2)::text "b 2" => "c 2"
```
