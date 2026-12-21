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
  toggle
</button>
<p
  class="o"
>
  5 b!
</p>
```
## Change
```
UPDATE: h1::text "a" => "b"
INSERT: .x, .o
UPDATE: .o::text@0 "" => "5"
UPDATE: .o::text@2 "" => "b!"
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
  toggle
</button>
```
## Change
```
REMOVE: p
```

# Update `{"show":true,"label":"c","start":3}`
```html
<h1>
  c
</h1>
<button
  class="x"
>
  toggle
</button>
```
## Change
```
UPDATE: h1::text "b" => "c"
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
  toggle
</button>
<p
  class="o"
>
  5 c!
</p>
```
## Change
```
INSERT: .o
UPDATE: .o::text@0 "" => "5"
UPDATE: .o::text@2 "" => "c!"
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
  toggle
</button>
```
## Change
```
UPDATE: h1::text "d" => "e"
INSERT: .x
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
  toggle
</button>
<p
  class="o"
>
  5 e!
</p>
```
## Change
```
INSERT: .o
UPDATE: .o::text@0 "" => "5"
UPDATE: .o::text@2 "" => "e!"
```

# Update `{"show":true,"label":"f","start":6}`
```html
<h1>
  f
</h1>
<button
  class="x"
>
  toggle
</button>
<p
  class="o"
>
  5 f!
</p>
```
## Change
```
UPDATE: h1::text "e" => "f"
UPDATE: .o::text@2 "e!" => "f!"
```
