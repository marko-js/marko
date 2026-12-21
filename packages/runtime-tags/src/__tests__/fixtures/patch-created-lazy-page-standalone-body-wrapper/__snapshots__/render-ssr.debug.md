# Render `{"page":0,"label":"a","start":1}`
```html
<header>
  <h1>
    a
  </h1>
</header>
<p
  class="one"
>
  one a
</p>
```

# Update `{"page":1,"label":"b","start":2}`
```html
<header>
  <h1>
    b
  </h1>
</header>
<div
  class="embedded"
>
  <button
    class="x"
  >
    2 b
  </button>
</div>
<p
  class="two"
>
  3
</p>
```
## Change
```
REMOVE: p
UPDATE: header > h1::text "a" => "b"
INSERT: .embedded, .two
UPDATE: .x::text@0 "" => "2"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<header>
  <h1>
    b
  </h1>
</header>
<div
  class="embedded"
>
  <button
    class="x"
  >
    3 b
  </button>
</div>
<p
  class="two"
>
  4
</p>
```
## Change
```
UPDATE: .x::text@0 "2" => "3"
UPDATE: .two::text "3" => "4"
```

# Update `{"page":1,"label":"c","start":3}`
```html
<header>
  <h1>
    c
  </h1>
</header>
<div
  class="embedded"
>
  <button
    class="x"
  >
    3 c
  </button>
</div>
<p
  class="two"
>
  4
</p>
```
## Change
```
UPDATE: header > h1::text "b" => "c"
UPDATE: .x::text@2 "b" => "c"
```

# Update `{"page":0,"label":"d","start":4}`
```html
<header>
  <h1>
    d
  </h1>
</header>
<p
  class="one"
>
  one d
</p>
```
## Change
```
REMOVE: div
REMOVE: p
UPDATE: header > h1::text "c" => "d"
INSERT: .one
```

# Update `{"page":1,"label":"e","start":5}`
```html
<header>
  <h1>
    e
  </h1>
</header>
<div
  class="embedded"
>
  <button
    class="x"
  >
    5 e
  </button>
</div>
<p
  class="two"
>
  6
</p>
```
## Change
```
REMOVE: p
UPDATE: header > h1::text "d" => "e"
INSERT: .embedded, .two
UPDATE: .x::text@0 "" => "5"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<header>
  <h1>
    e
  </h1>
</header>
<div
  class="embedded"
>
  <button
    class="x"
  >
    6 e
  </button>
</div>
<p
  class="two"
>
  7
</p>
```
## Change
```
UPDATE: .x::text@0 "5" => "6"
UPDATE: .two::text "6" => "7"
```
