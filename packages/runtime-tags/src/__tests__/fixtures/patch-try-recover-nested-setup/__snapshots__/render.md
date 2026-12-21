# Render `{"label":"a","show":true}`
```html
<button
  class="page"
>
  0
</button>
<span>
  a
</span>
<button
  class="kid"
>
  a
</button>
```
## Console
```
LOG "child" "a"
```

# Update
```js
doc.querySelector(selector).click();
```
```html
<button
  class="page"
>
  0
</button>
<span>
  a
</span>
<button
  class="kid"
>
  a!
</button>
```
## Change
```
UPDATE: .kid::text "a" => "a!"
```
## Console
```
LOG "child" "a!"
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```

# Update
```js
doc.querySelector(selector).click();
```
```html
<button
  class="page"
>
  1
</button>
broken
```
## Change
```
REMOVE: button
REMOVE: span
UPDATE: .page::text "0" => "1"
INSERT: ::text("broken")
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```

# Update
```js
doc.querySelector(selector).click();
```
```html
<button
  class="page"
>
  2
</button>
broken
```
## Change
```
UPDATE: .page::text "1" => "2"
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```

# Update `{"label":"b","show":true}`
```html
<button
  class="page"
>
  2
</button>
<span>
  b
</span>
<button
  class="kid"
>
  b
</button>
```
## Change
```
REMOVE: ::text("broken")
INSERT: span
UPDATE: span::text " " => "b"
INSERT: .kid
UPDATE: .kid::text " " => "b"
```
## Console
```
LOG "child" "b"
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```

# Update
```js
doc.querySelector(selector).click();
```
```html
<button
  class="page"
>
  2
</button>
<span>
  b
</span>
<button
  class="kid"
>
  b!
</button>
```
## Change
```
UPDATE: .kid::text "b" => "b!"
```
## Console
```
LOG "child" "b!"
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```

# Update `{"label":"c","show":true}`
```html
<button
  class="page"
>
  2
</button>
<span>
  c
</span>
<button
  class="kid"
>
  b!
</button>
```
## Change
```
UPDATE: span::text "b" => "c"
```

# Update
```js
assert.equal(doc.querySelector(".kid")?.textContent, text);
```
