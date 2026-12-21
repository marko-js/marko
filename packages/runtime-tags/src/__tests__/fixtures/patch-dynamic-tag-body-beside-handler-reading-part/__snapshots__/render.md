# Render `{"wide":false,"user":{"name":"a","email":"SECRET_a"},"owner":{"name":"a","email":"SECRET_a"},"editor":{"name":"a","email":"SECRET_a"},"author":{"name":"a","email":"SECRET_a"}}`
```html
<main>
  <i>
    a
  </i>
  <i>
    a
  </i>
  <i>
    a
  </i>
  <i>
    a
  </i>
</main>
<button />
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <i>
    a
  </i>
  <i>
    a
  </i>
  <i>
    a
  </i>
  <i>
    a
  </i>
</main>
<button>
  aaaa
</button>
```
## Change
```
UPDATE: button::text "" => "aaaa"
```

# Update `{"wide":false,"user":{"name":"b","email":"SECRET_b"},"owner":{"name":"b","email":"SECRET_b"},"editor":{"name":"b","email":"SECRET_b"},"author":{"name":"b","email":"SECRET_b"}}`
```html
<main>
  <i>
    b
  </i>
  <i>
    b
  </i>
  <i>
    b
  </i>
  <i>
    b
  </i>
</main>
<button>
  aaaa
</button>
```
## Change
```
UPDATE: main > i:nth-of-type(1)::text "a" => "b"
UPDATE: main > i:nth-of-type(2)::text "a" => "b"
UPDATE: main > i:nth-of-type(3)::text "a" => "b"
UPDATE: main > i:nth-of-type(4)::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <i>
    b
  </i>
  <i>
    b
  </i>
  <i>
    b
  </i>
  <i>
    b
  </i>
</main>
<button>
  bbbb
</button>
```
## Change
```
UPDATE: button::text "aaaa" => "bbbb"
```

# Update `{"wide":true,"user":{"name":"c","email":"SECRET_c"},"owner":{"name":"c","email":"SECRET_c"},"editor":{"name":"c","email":"SECRET_c"},"author":{"name":"c","email":"SECRET_c"}}`
```html
<main
  class="wide"
>
  <i>
    c
  </i>
  <i>
    c
  </i>
  <i>
    c
  </i>
  <i>
    c
  </i>
</main>
<button>
  bbbb
</button>
```
## Change
```
REMOVE: main
INSERT: .wide
INSERT: .wide > i:nth-of-type(1), .wide > i:nth-of-type(2), .wide > i:nth-of-type(3), .wide > i:nth-of-type(4)
UPDATE: .wide > i:nth-of-type(1)::text " " => "c"
UPDATE: .wide > i:nth-of-type(2)::text " " => "c"
UPDATE: .wide > i:nth-of-type(3)::text " " => "c"
UPDATE: .wide > i:nth-of-type(4)::text " " => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main
  class="wide"
>
  <i>
    c
  </i>
  <i>
    c
  </i>
  <i>
    c
  </i>
  <i>
    c
  </i>
</main>
<button>
  cccc
</button>
```
## Change
```
UPDATE: button::text "bbbb" => "cccc"
```

# Update `{"wide":true,"user":{"name":"d","email":"SECRET_d"},"owner":{"name":"d","email":"SECRET_d"},"editor":{"name":"d","email":"SECRET_d"},"author":{"name":"d","email":"SECRET_d"}}`
```html
<main
  class="wide"
>
  <i>
    d
  </i>
  <i>
    d
  </i>
  <i>
    d
  </i>
  <i>
    d
  </i>
</main>
<button>
  cccc
</button>
```
## Change
```
UPDATE: .wide > i:nth-of-type(1)::text "c" => "d"
UPDATE: .wide > i:nth-of-type(2)::text "c" => "d"
UPDATE: .wide > i:nth-of-type(3)::text "c" => "d"
UPDATE: .wide > i:nth-of-type(4)::text "c" => "d"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main
  class="wide"
>
  <i>
    d
  </i>
  <i>
    d
  </i>
  <i>
    d
  </i>
  <i>
    d
  </i>
</main>
<button>
  dddd
</button>
```
## Change
```
UPDATE: button::text "cccc" => "dddd"
```
