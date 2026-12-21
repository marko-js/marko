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
  b 2 b
</button>
```
## Change
```
UPDATE: h1::text "a" => "b"
INSERT: .x
UPDATE: .x::text@2 "" => "2"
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
  b 3 b
</button>
```
## Change
```
UPDATE: .x::text@2 "2" => "3"
```

# Update `{"show":true,"label":"c","start":3}`
```html
<h1>
  c
</h1>
<button
  class="x"
>
  c 3 c
</button>
```
## Change
```
UPDATE: h1::text "b" => "c"
UPDATE: .x::text@0 "b" => "c"
UPDATE: .x::text@4 "b" => "c"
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
  c 4 c
</button>
```
## Change
```
UPDATE: .x::text@2 "3" => "4"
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
  e 5 e
</button>
```
## Change
```
UPDATE: h1::text "d" => "e"
INSERT: .x
UPDATE: .x::text@2 "" => "5"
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
  e 6 e
</button>
```
## Change
```
UPDATE: .x::text@2 "5" => "6"
```

# Update `{"show":true,"label":"f","start":6}`
```html
<h1>
  f
</h1>
<button
  class="x"
>
  f 6 f
</button>
```
## Change
```
UPDATE: h1::text "e" => "f"
UPDATE: .x::text@0 "e" => "f"
UPDATE: .x::text@4 "e" => "f"
```
