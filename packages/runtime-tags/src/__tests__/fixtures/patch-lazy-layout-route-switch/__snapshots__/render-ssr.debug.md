# Render `{"page":0}`
```html
<p>
  home
</p>
```

# Update `{"page":1,"list":{"value":["x","y"]}}`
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
</main>
```
## Change
```
REMOVE: p
INSERT: nav, main
INSERT: nav > a:nth-of-type(1), nav > a:nth-of-type(2)
```

# Update `{"page":2,"list":{"value":["x"]}}`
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
</main>
```
## Change
```
REMOVE: nav > a
REMOVE: main > h1
INSERT: main > h1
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
