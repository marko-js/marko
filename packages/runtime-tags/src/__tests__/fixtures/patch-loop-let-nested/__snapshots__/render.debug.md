# Render `{"items":[{"id":1,"label":"Apples","detailed":true}]}`
```html
<ul>
  <li>
    Apples
    <span>
      0
    </span>
    <button>
      note
    </button>
  </li>
</ul>
```

# Update
```js
document.querySelector("button").click();
```
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      note
    </button>
  </li>
</ul>
```
## Change
```
UPDATE: ul > li > span::text "0" => "1"
```

# Update `{"items":[{"id":1,"label":"Fuji Apples","detailed":true}]}`
```html
<ul>
  <li>
    Fuji Apples
    <span>
      1
    </span>
    <button>
      note
    </button>
  </li>
</ul>
```
## Change
```
UPDATE: ul > li::text "Apples" => "Fuji Apples"
```

# Update `{"items":[{"id":1,"label":"Fuji Apples","detailed":false}]}`
```html
<ul>
  <li>
    Fuji Apples
  </li>
</ul>
```
## Change
```
REMOVE: ul > li > button
REMOVE: ul > li > span
```

# Update `{"items":[{"id":1,"label":"Fuji Apples","detailed":true}]}`
```html
<ul>
  <li>
    Fuji Apples
    <span>
      0
    </span>
    <button>
      note
    </button>
  </li>
</ul>
```
## Change
```
INSERT: ul > li > span, ul > li > button
```

# Update `{"items":[{"id":2,"label":"Milk","detailed":true},{"id":1,"label":"Fuji Apples","detailed":true}]}`
```html
<ul>
  <li>
    Milk
    <span>
      0
    </span>
    <button>
      note
    </button>
  </li>
  <li>
    Fuji Apples
    <span>
      0
    </span>
    <button>
      note
    </button>
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(1)
UPDATE: ul > li:nth-of-type(1)::text "" => "Milk"
INSERT: ul > li:nth-of-type(1) > span, ul > li:nth-of-type(1) > button
```
