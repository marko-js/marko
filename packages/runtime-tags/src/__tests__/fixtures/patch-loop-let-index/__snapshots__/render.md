# Render `{"labels":["Apples","Bread"]}`
```html
<ul>
  <li>
    Apples
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Bread
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```

# Update
```js
document.querySelectorAll("button")[nth].click();
```
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Bread
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1) > span::text "0" => "1"
```

# Update `{"labels":["Apples","Bread","Milk"]}`
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Bread
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Milk
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(3)
```

# Update
```js
document.querySelectorAll("button")[nth].click();
```
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Bread
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Milk
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(3) > span::text "0" => "1"
```

# Update `{"labels":["Apples"]}`
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```
## Change
```
REMOVE: ul > li
REMOVE: ul > li
```

# Update `{"labels":["Apples","Bread","Milk"]}`
```html
<ul>
  <li>
    Apples
    <span>
      1
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Bread
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
  <li>
    Milk
    <span>
      0
    </span>
    <button>
      +
    </button>
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(2)
INSERT: ul > li:nth-of-type(3)
```
