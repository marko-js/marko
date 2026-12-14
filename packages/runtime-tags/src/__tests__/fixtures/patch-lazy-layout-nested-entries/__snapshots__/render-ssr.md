# Render `{"page":0}`
```html
<p>
  home
</p>
```

# Update `{"page":1,"wide":true,"note":"a1","list":{"value":["x","y"]}}`
```html
<nav>
  <a>
    x
  </a>
  <a>
    y
  </a>
</nav>
<main>
  <h1>
    A
  </h1>
  <p>
    a1
  </p>
  <p>
    wide
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: p
INSERT: nav, main
INSERT: nav > a:nth-of-type(1), nav > a:nth-of-type(2)
```

# Update `{"page":2,"wide":false,"note":"b1","list":{"value":["x"]}}`
```html
<nav>
  <a>
    x
  </a>
</nav>
<main>
  <h1>
    B
  </h1>
  <p>
    b1
  </p>
</main>
```
## Change
```
REMOVE: nav > a
REMOVE: main > button
REMOVE: main > h1
REMOVE: main > p
REMOVE: main > p
INSERT: main > h1, main > p
```

# Update `{"page":1,"wide":false,"note":"a2","list":{"value":["z"]}}`
```html
<nav>
  <a>
    z
  </a>
</nav>
<main>
  <h1>
    A
  </h1>
  <p>
    a2
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
UPDATE: nav > a::text "x" => "z"
REMOVE: main > h1
REMOVE: main > p
INSERT: main > h1, main > p, main > button
```

# Update `{"page":0}`
```html
<p>
  home
</p>
```
## Change
```
REMOVE: main
REMOVE: nav
INSERT: p
```
