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
<button
  class="x"
>
  2 b
</button>
<p
  class="total"
>
  3
</p>
```
## Change
```
UPDATE: h1::text "a" => "b"
INSERT: .x, .total
UPDATE: .total::text " " => "3"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  b
</h1>
<button
  class="x"
>
  3 b
</button>
<p
  class="total"
>
  4
</p>
```
## Change
```
UPDATE: .x::text@0 "2" => "3"
UPDATE: .total::text "3" => "4"
```

# Update `{"show":true,"label":"c","start":3}`
```html
<h1>
  c
</h1>
<button
  class="x"
>
  3 c
</button>
<p
  class="total"
>
  4
</p>
```
## Change
```
UPDATE: h1::text "b" => "c"
UPDATE: .x::text@2 "b" => "c"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  c
</h1>
<button
  class="x"
>
  4 c
</button>
<p
  class="total"
>
  5
</p>
```
## Change
```
UPDATE: .x::text@0 "3" => "4"
UPDATE: .total::text "4" => "5"
```

# Update `{"show":false,"label":"d","start":4}`
```html
<h1>
  d
</h1>
```
## Change
```
REMOVE: button
REMOVE: p
UPDATE: h1::text "c" => "d"
```

# Update `{"show":true,"label":"e","start":5}`
```html
<h1>
  e
</h1>
<button
  class="x"
>
  5 e
</button>
<p
  class="total"
>
  6
</p>
```
## Change
```
UPDATE: h1::text "d" => "e"
INSERT: .x, .total
UPDATE: .total::text " " => "6"
```

# Update
```js
for (const el of document.querySelectorAll(selector)) el.click();
```
```html
<h1>
  e
</h1>
<button
  class="x"
>
  6 e
</button>
<p
  class="total"
>
  7
</p>
```
## Change
```
UPDATE: .x::text@0 "5" => "6"
UPDATE: .total::text "6" => "7"
```

# Update `{"show":true,"label":"f","start":6}`
```html
<h1>
  f
</h1>
<button
  class="x"
>
  6 f
</button>
<p
  class="total"
>
  7
</p>
```
## Change
```
UPDATE: h1::text "e" => "f"
UPDATE: .x::text@2 "e" => "f"
```
