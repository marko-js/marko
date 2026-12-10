# Render `{"$global":{"x":"a","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <b>
    0.0a
  </b>
  <b>
    0.1a
  </b>
  <b>
    1.0a
  </b>
  <b>
    1.1a
  </b>
</ul>
```

# Update `{"$global":{"x":"b","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <b>
    0.0b
  </b>
  <b>
    0.1b
  </b>
  <b>
    1.0b
  </b>
  <b>
    1.1b
  </b>
</ul>
```
## Change
```
UPDATE: ul > b:nth-of-type(1)::text "0.0a" => "0.0b"
UPDATE: ul > b:nth-of-type(2)::text "0.1a" => "0.1b"
UPDATE: ul > b:nth-of-type(3)::text "1.0a" => "1.0b"
UPDATE: ul > b:nth-of-type(4)::text "1.1a" => "1.1b"
```

# Update assertRows

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<ul>
  <b>
    0.0b
  </b>
  <b>
    0.1b
  </b>
  <b>
    1.0b
  </b>
  <b>
    1.1b
  </b>
  <b>
    2.0b
  </b>
  <b>
    2.1b
  </b>
</ul>
```
## Change
```
INSERT: ul > b:nth-of-type(5), ul > b:nth-of-type(6)
```

# Update `{"$global":{"x":"c","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <b>
    0.0c
  </b>
  <b>
    0.1c
  </b>
  <b>
    1.0c
  </b>
  <b>
    1.1c
  </b>
  <b>
    2.0c
  </b>
  <b>
    2.1c
  </b>
</ul>
```
## Change
```
UPDATE: ul > b:nth-of-type(1)::text "0.0b" => "0.0c"
UPDATE: ul > b:nth-of-type(2)::text "0.1b" => "0.1c"
UPDATE: ul > b:nth-of-type(3)::text "1.0b" => "1.0c"
UPDATE: ul > b:nth-of-type(4)::text "1.1b" => "1.1c"
UPDATE: ul > b:nth-of-type(5)::text "2.0b" => "2.0c"
UPDATE: ul > b:nth-of-type(6)::text "2.1b" => "2.1c"
```

# Update assertRows
