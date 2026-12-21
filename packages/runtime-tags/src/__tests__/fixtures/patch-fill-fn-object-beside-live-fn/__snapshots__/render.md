# Render `{"title":"a"}`
```html
<main>
  <em>
    x:a
  </em>
  <em>
    (xa)
  </em>
  <em>
    x'a
  </em>
  <em>
    x[a
  </em>
  <em>
    x`a
  </em>
  <em>
    x=a
  </em>
  <em>
    x0a
  </em>
  <em>
    x#a
  </em>
  <button>
    t
  </button>
</main>
```

# Update `{"title":"b"}`
```html
<main>
  <em>
    x:b
  </em>
  <em>
    (xb)
  </em>
  <em>
    x'b
  </em>
  <em>
    x[b
  </em>
  <em>
    x`b
  </em>
  <em>
    x=b
  </em>
  <em>
    x0b
  </em>
  <em>
    x#b
  </em>
  <button>
    t
  </button>
</main>
```
## Change
```
UPDATE: main > em:nth-of-type(1)::text "x:a" => "x:b"
UPDATE: main > em:nth-of-type(2)::text "(xa)" => "(xb)"
UPDATE: main > em:nth-of-type(3)::text "x'a" => "x'b"
UPDATE: main > em:nth-of-type(4)::text "x[a" => "x[b"
UPDATE: main > em:nth-of-type(5)::text "x`a" => "x`b"
UPDATE: main > em:nth-of-type(6)::text "x=a" => "x=b"
UPDATE: main > em:nth-of-type(7)::text "x0a" => "x0b"
UPDATE: main > em:nth-of-type(8)::text "x#a" => "x#b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <button>
    t
  </button>
</main>
```
## Change
```
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
REMOVE: main > em
```

# Update `{"title":"c"}`

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <em>
    x:c
  </em>
  <em>
    (xc)
  </em>
  <em>
    x'c
  </em>
  <em>
    x[c
  </em>
  <em>
    x`c
  </em>
  <em>
    x=c
  </em>
  <em>
    x0c
  </em>
  <em>
    x#c
  </em>
  <button>
    t
  </button>
</main>
```
## Change
```
INSERT: main > em:nth-of-type(1), main > em:nth-of-type(2), main > em:nth-of-type(3), main > em:nth-of-type(4), main > em:nth-of-type(5), main > em:nth-of-type(6), main > em:nth-of-type(7), main > em:nth-of-type(8)
UPDATE: main > em:nth-of-type(1)::text " " => "x:c"
UPDATE: main > em:nth-of-type(2)::text " " => "(xc)"
UPDATE: main > em:nth-of-type(3)::text " " => "x'c"
UPDATE: main > em:nth-of-type(4)::text " " => "x[c"
UPDATE: main > em:nth-of-type(5)::text " " => "x`c"
UPDATE: main > em:nth-of-type(6)::text " " => "x=c"
UPDATE: main > em:nth-of-type(7)::text " " => "x0c"
UPDATE: main > em:nth-of-type(8)::text " " => "x#c"
```
