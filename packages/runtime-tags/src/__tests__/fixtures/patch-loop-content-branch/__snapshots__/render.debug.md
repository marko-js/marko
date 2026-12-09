# Render `{"items":[{"t":"a","n":"1","alt":false},{"t":"b","n":"2","alt":true}]}`
```html
<ul>
  <li>
    <b>
      a
    </b>
    <span>
      1
    </span>
  </li>
  <li>
    <b>
      b
    </b>
    <em>
      2
    </em>
  </li>
</ul>
```

# Update `{"items":[{"t":"a","n":"11","alt":true},{"t":"b","n":"22","alt":false},{"t":"c","n":"3","alt":false}]}`
```html
<ul>
  <li>
    <b>
      a
    </b>
    <em>
      11
    </em>
  </li>
  <li>
    <b>
      b
    </b>
    <span>
      22
    </span>
  </li>
  <li>
    <b>
      c
    </b>
    <span>
      3
    </span>
  </li>
</ul>
```
## Change
```
REMOVE: ul > li:nth-of-type(1) > span
INSERT: ul > li:nth-of-type(1) > em
REMOVE: ul > li:nth-of-type(2) > em
INSERT: ul > li:nth-of-type(2) > span
INSERT: ul > li:nth-of-type(3)
UPDATE: ul > li:nth-of-type(3) > b::text " " => "c"
INSERT: ul > li:nth-of-type(3) > span
```

# Update `{"items":[{"t":"c","n":"33","alt":true}]}`
```html
<ul>
  <li>
    <b>
      c
    </b>
    <em>
      33
    </em>
  </li>
</ul>
```
## Change
```
REMOVE: ul > li
REMOVE: ul > li
UPDATE: ul > li > b::text "a" => "c"
UPDATE: ul > li > em::text "11" => "33"
```

# Update `{"items":[{"t":"x","n":"9","alt":false},{"t":"y","n":"8","alt":true}]}`
```html
<ul>
  <li>
    <b>
      x
    </b>
    <span>
      9
    </span>
  </li>
  <li>
    <b>
      y
    </b>
    <em>
      8
    </em>
  </li>
</ul>
```
## Change
```
REMOVE: ul > li:nth-of-type(1) > em
UPDATE: ul > li:nth-of-type(1) > b::text "c" => "x"
INSERT: ul > li:nth-of-type(1) > span
INSERT: ul > li:nth-of-type(2)
UPDATE: ul > li:nth-of-type(2) > b::text " " => "y"
INSERT: ul > li:nth-of-type(2) > em
```
