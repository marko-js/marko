# Render `{"on":true,"as":["x"],"bs":[1,2],"note":"n"}`
```html
<button
  class="inc"
>
  0
</button>
<ul>
  <li>
    x:1:n
  </li>
  <li>
    x:2:n
  </li>
</ul>
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="inc"
>
  1
</button>
<ul>
  <li>
    x:1:n
  </li>
  <li>
    x:2:n
  </li>
</ul>
```
## Change
```
UPDATE: .inc::text "0" => "1"
```

# Update `{"on":true,"as":["x","y"],"bs":[1],"note":"m"}`
```html
<button
  class="inc"
>
  1
</button>
<ul>
  <li>
    x:1:m
  </li>
</ul>
<ul>
  <li>
    y:1:m
  </li>
</ul>
```
## Change
```
REMOVE: ul:nth-of-type(1) > li
UPDATE: ul:nth-of-type(1) > li::text@4 "n" => "m"
INSERT: ul:nth-of-type(2)
INSERT: ul:nth-of-type(2) > li
INSERT: ul:nth-of-type(2) > li::text("y"), ul:nth-of-type(2) > li::text(":"), ul:nth-of-type(2) > li::text("1"), ul:nth-of-type(2) > li::text(":"), ul:nth-of-type(2) > li::text("m")
UPDATE: ul:nth-of-type(2) > li::text@0 "" => "y"
UPDATE: ul:nth-of-type(2) > li::text@2 "" => "1"
UPDATE: ul:nth-of-type(2) > li::text@4 "" => "m"
```

# Update `{"on":false,"as":["y"],"bs":[2],"note":"o"}`
```html
<button
  class="inc"
>
  1
</button>
<ol>
  <li>
    y:2:o
  </li>
</ol>
```
## Change
```
REMOVE: ul
REMOVE: ul
INSERT: ol
INSERT: ol > li
INSERT: ol > li::text("y"), ol > li::text(":"), ol > li::text("2"), ol > li::text(":"), ol > li::text("o")
UPDATE: ol > li::text@0 "" => "y"
UPDATE: ol > li::text@2 "" => "2"
UPDATE: ol > li::text@4 "" => "o"
```

# Update `{"on":true,"as":["z"],"bs":[3],"note":"p"}`
```html
<button
  class="inc"
>
  1
</button>
<ul>
  <li>
    z:3:p
  </li>
</ul>
```
## Change
```
REMOVE: ol
INSERT: ul
INSERT: ul > li
INSERT: ul > li::text("z"), ul > li::text(":"), ul > li::text("3"), ul > li::text(":"), ul > li::text("p")
UPDATE: ul > li::text@0 "" => "z"
UPDATE: ul > li::text@2 "" => "3"
UPDATE: ul > li::text@4 "" => "p"
```
