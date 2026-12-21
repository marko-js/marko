# Render `{"title":"a","posts":[{"id":1,"title":"a 1","notes":"SECRET_a1"},{"id":2,"title":"a 2","notes":"SECRET_a2"}]}`
```html
<div>
  <p>
    a 1
  </p>
  <p>
    a 2
  </p>
</div>
<section
  class="a"
>
  <b>
    a 1
  </b>
  <b>
    a 2
  </b>
</section>
```

# Update `{"title":"b","posts":[{"id":1,"title":"b 1","notes":"SECRET_b1"},{"id":2,"title":"b 2","notes":"SECRET_b2"}]}`
```html
<div>
  <p>
    b 1
  </p>
  <p>
    b 2
  </p>
</div>
<section
  class="b"
>
  <b>
    b 1
  </b>
  <b>
    b 2
  </b>
</section>
```
## Change
```
UPDATE: div > p:nth-of-type(1)::text "a 1" => "b 1"
UPDATE: div > p:nth-of-type(2)::text "a 2" => "b 2"
UPDATE: .b[class] "a" => "b"
UPDATE: .b > b:nth-of-type(1)::text "a 1" => "b 1"
UPDATE: .b > b:nth-of-type(2)::text "a 2" => "b 2"
```

# Update `{"title":"c","posts":[{"id":1,"title":"c 1","notes":"SECRET_c1"}]}`
```html
<div />
<section
  class="c"
>
  <b>
    c 1
  </b>
</section>
```
## Change
```
REMOVE: div > :is(p, p)
UPDATE: .c[class] "b" => "c"
REMOVE: .c > b
UPDATE: .c > b::text "b 1" => "c 1"
```

# Update `{"as":"main","title":"d","posts":[{"id":1,"title":"d 1","notes":"SECRET_d1"},{"id":2,"title":"d 2","notes":"SECRET_d2"}]}`
```html
<main>
  <p>
    d 1
  </p>
  <p>
    d 2
  </p>
</main>
<main
  class="d"
>
  <b>
    d 1
  </b>
  <b>
    d 2
  </b>
</main>
```
## Change
```
REMOVE: div
REMOVE: section
INSERT: main:nth-of-type(1)
INSERT: main:nth-of-type(1) > p:nth-of-type(1)
INSERT: main:nth-of-type(1) > p:nth-of-type(2)
INSERT: .d
UPDATE: .d[class] null => "d"
INSERT: .d > b:nth-of-type(1)
INSERT: .d > b:nth-of-type(2)
```
