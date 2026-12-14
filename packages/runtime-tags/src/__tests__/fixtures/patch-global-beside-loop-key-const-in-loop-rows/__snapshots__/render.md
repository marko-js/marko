# Render `{"$global":{"x":"a","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    0?:a
  </li>
  <li>
    1?:a
  </li>
</ul>
```

# Update `{"$global":{"x":"b","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    0?:b
  </li>
  <li>
    1?:b
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1)::text "0?:a" => "0?:b"
UPDATE: ul > li:nth-of-type(2)::text "1?:a" => "1?:b"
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
  <li>
    0?:b
  </li>
  <li>
    1?:b
  </li>
  <li>
    2?:b
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(3)
```

# Update `{"$global":{"x":"c","serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    0?:c
  </li>
  <li>
    1?:c
  </li>
  <li>
    2?:c
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1)::text "0?:b" => "0?:c"
UPDATE: ul > li:nth-of-type(2)::text "1?:b" => "1?:c"
UPDATE: ul > li:nth-of-type(3)::text "2?:b" => "2?:c"
```

# Update assertRows
