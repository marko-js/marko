# Render `{"show":false,"label":"a","start":1}`
```html
<h1>
  a
</h1>
```

# Update `{"show":true,"label":"b","start":2}`
```html
<h1>
  b
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    2 b
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    b
  </p>
</div>
```
## Change
```
UPDATE: h1::text "a" => "b"
INSERT: div:nth-of-type(1), div:nth-of-type(2)
UPDATE: .x::text@0 "" => "2"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  b
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    3 b
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    b
  </p>
</div>
```
## Change
```
UPDATE: .x::text@0 "2" => "3"
```

# Update `{"show":true,"label":"c","start":3}`
```html
<h1>
  c
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    3 c
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    c
  </p>
</div>
```
## Change
```
UPDATE: h1::text "b" => "c"
UPDATE: .x::text@2 "b" => "c"
UPDATE: .w::text "b" => "c"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  c
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    4 c
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    c
  </p>
</div>
```
## Change
```
UPDATE: .x::text@0 "3" => "4"
```

# Update `{"show":false,"label":"d","start":4}`
```html
<h1>
  d
</h1>
```
## Change
```
REMOVE: div
REMOVE: div
UPDATE: h1::text "c" => "d"
```

# Update `{"show":true,"label":"e","start":5}`
```html
<h1>
  e
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    5 e
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    e
  </p>
</div>
```
## Change
```
UPDATE: h1::text "d" => "e"
INSERT: div:nth-of-type(1), div:nth-of-type(2)
UPDATE: .x::text@0 "" => "5"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  e
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    6 e
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    e
  </p>
</div>
```
## Change
```
UPDATE: .x::text@0 "5" => "6"
```

# Update `{"show":true,"label":"f","start":6}`
```html
<h1>
  f
</h1>
<div
  class="wrap"
>
  <button
    class="x"
  >
    6 f
  </button>
</div>
<div
  class="wrap"
>
  <p
    class="w"
  >
    f
  </p>
</div>
```
## Change
```
UPDATE: h1::text "e" => "f"
UPDATE: .x::text@2 "e" => "f"
UPDATE: .w::text "e" => "f"
```
