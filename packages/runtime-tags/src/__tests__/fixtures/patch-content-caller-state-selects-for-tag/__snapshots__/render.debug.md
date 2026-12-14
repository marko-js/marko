# Render `{"title":"a"}`
```html
<ul>
  <li>
    <button>
      row
    </button>
  </li>
</ul>
<section>
  <em>
    a
  </em>
</section>
<p>
  a
</p>
```

# Update
```js
document.querySelector("li button").click();
```
```html
<ul>
  <li>
    <button>
      row
    </button>
  </li>
  <li>
    <button>
      row
    </button>
  </li>
</ul>
<div>
  <em>
    a
  </em>
</div>
<p>
  a
</p>
```
## Change
```
REMOVE: section
INSERT: ul > li:nth-of-type(2)
INSERT: ul > li:nth-of-type(2) > button
INSERT: div
INSERT: div > em
UPDATE: div > em::text " " => "a"
```

# Update `{"title":"b"}`
```html
<ul>
  <li>
    <button>
      row
    </button>
  </li>
  <li>
    <button>
      row
    </button>
  </li>
</ul>
<div>
  <em>
    b
  </em>
</div>
<p>
  b
</p>
```
## Change
```
UPDATE: div > em::text "a" => "b"
UPDATE: p::text "a" => "b"
```

# Update
```js
document.querySelector("li button").click();
```
```html
<ul>
  <li>
    <button>
      row
    </button>
  </li>
</ul>
<section>
  <em>
    b
  </em>
</section>
<p>
  b
</p>
```
## Change
```
REMOVE: div
REMOVE: ul > li
INSERT: section
INSERT: section > em
UPDATE: section > em::text " " => "b"
```

# Update `{"title":"c"}`
```html
<ul>
  <li>
    <button>
      row
    </button>
  </li>
</ul>
<section>
  <em>
    c
  </em>
</section>
<p>
  c
</p>
```
## Change
```
UPDATE: section > em::text "b" => "c"
UPDATE: p::text "b" => "c"
```
