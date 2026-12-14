# Render `{"show":false,"label":"a","first":false}`

# Update `{"show":true,"label":"b","first":false}`
```html
<i />
<button>
  toggle
</button>
<header>
  <strong>
    b
  </strong>
</header>
```
## Change
```
INSERT: i, button, header
INSERT: header > strong
UPDATE: header > strong::text " " => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i />
<button>
  toggle
</button>
```
## Change
```
REMOVE: header
```

# Update `{"show":true,"label":"c","first":true}`
```html
<i />
<button>
  toggle
</button>
<strong>
  c
</strong>
<strong>
  c
</strong>
<strong>
  c
</strong>
```
## Change
```
INSERT: strong:nth-of-type(1)
UPDATE: strong:nth-of-type(1)::text " " => "c"
INSERT: strong:nth-of-type(2)
UPDATE: strong:nth-of-type(2)::text " " => "c"
INSERT: strong:nth-of-type(3)
UPDATE: strong:nth-of-type(3)::text " " => "c"
```

# Update `{"show":true,"label":"d","first":true}`
```html
<i />
<button>
  toggle
</button>
<strong>
  d
</strong>
<strong>
  d
</strong>
<strong>
  d
</strong>
```
## Change
```
UPDATE: strong:nth-of-type(1)::text "c" => "d"
UPDATE: strong:nth-of-type(2)::text "c" => "d"
UPDATE: strong:nth-of-type(3)::text "c" => "d"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i />
<button>
  toggle
</button>
<header>
  <strong>
    d
  </strong>
</header>
<strong>
  d
</strong>
<strong>
  d
</strong>
<strong>
  d
</strong>
```
## Change
```
INSERT: header
INSERT: header > strong
UPDATE: header > strong::text " " => "d"
```
