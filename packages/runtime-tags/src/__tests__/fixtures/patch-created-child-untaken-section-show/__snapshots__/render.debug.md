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
  0
</button>
<p>
  b
</p>
```
## Change
```
UPDATE: h1::text "a" => "b"
INSERT: .x, p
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
  1
</button>
<p>
  b
</p>
```
## Change
```
UPDATE: .x::text "0" => "1"
```

# Update `{"show":true,"label":"c","start":3}`
```html
<h1>
  c
</h1>
<button
  class="x"
>
  1
</button>
<p>
  c
</p>
```
## Change
```
UPDATE: h1::text "b" => "c"
UPDATE: p::text "b" => "c"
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
  2
</button>
<p>
  c
</p>
```
## Change
```
UPDATE: .x::text "1" => "2"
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
  0
</button>
<p>
  e
</p>
```
## Change
```
UPDATE: h1::text "d" => "e"
INSERT: .x, p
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
  1
</button>
<p>
  e
</p>
```
## Change
```
UPDATE: .x::text "0" => "1"
```

# Update `{"show":true,"label":"f","start":6}`
```html
<h1>
  f
</h1>
<button
  class="x"
>
  1
</button>
<p>
  f
</p>
```
## Change
```
UPDATE: h1::text "e" => "f"
UPDATE: p::text "e" => "f"
```
