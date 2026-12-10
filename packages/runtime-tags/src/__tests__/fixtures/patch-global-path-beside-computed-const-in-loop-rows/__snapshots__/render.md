# Render `{"$global":{"x":{"y":"a"},"serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    2:a
  </li>
  <li>
    2:a
  </li>
</ul>
```

# Update `{"$global":{"x":{"y":"b"},"serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    2:b
  </li>
  <li>
    2:b
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1)::text "2:a" => "2:b"
UPDATE: ul > li:nth-of-type(2)::text "2:a" => "2:b"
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
    2:b
  </li>
  <li>
    2:b
  </li>
  <li>
    2:b
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(3)
```

# Update `{"$global":{"x":{"y":"c"},"serializedGlobals":["x"]}}`
```html
<button>
  +
</button>
<ul>
  <li>
    2:c
  </li>
  <li>
    2:c
  </li>
  <li>
    2:c
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1)::text "2:b" => "2:c"
UPDATE: ul > li:nth-of-type(2)::text "2:b" => "2:c"
UPDATE: ul > li:nth-of-type(3)::text "2:b" => "2:c"
```

# Update assertRows
