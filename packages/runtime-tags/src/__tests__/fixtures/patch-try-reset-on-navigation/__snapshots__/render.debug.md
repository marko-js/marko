# Render `{"label":"start"}`
```html
<button
  class="page"
>
  0
</button>
<p>
  start
</p>
```

# Update `{"error":"first"}`
```html
<button
  class="page"
>
  0
</button>
<button
  class="edit"
>
  first:0
</button>
```
## Change
```
REMOVE: p
INSERT: .edit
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
<button
  class="edit"
>
  first:1
</button>
```
## Change
```
UPDATE: .edit::text@6 "0" => "1"
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
```

# Update `{"error":"first"}`
```html
<button
  class="page"
>
  0
</button>
<button
  class="edit"
>
  first:0
</button>
```
## Change
```
REMOVE: .edit
INSERT: .edit
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
```

# Update `{"error":"second"}`
```html
<button
  class="page"
>
  0
</button>
<button
  class="edit"
>
  second:0
</button>
```
## Change
```
REMOVE: .edit
INSERT: .edit
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
```

# Update `{"label":"ready"}`
```html
<button
  class="page"
>
  0
</button>
<p>
  ready
</p>
```
## Change
```
REMOVE: button
INSERT: p
UPDATE: p::text " " => "ready"
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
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
<button
  class="edit"
>
  client:0
</button>
```
## Change
```
REMOVE: p
UPDATE: .page::text "0" => "1"
INSERT: .edit
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
```

# Update `{"label":"pending"}`
```html
<button
  class="page"
>
  1
</button>
<button
  class="edit"
>
  client:0
</button>
```
## Change
```
INSERT: p
REMOVE: .edit
REMOVE: p
INSERT: .edit
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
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
<button
  class="edit"
>
  client:0
</button>
```
## Change
```
UPDATE: .page::text "1" => "2"
```

# Update `{"label":"done"}`
```html
<button
  class="page"
>
  2
</button>
<p>
  done
</p>
```
## Change
```
REMOVE: button
INSERT: p
UPDATE: p::text " " => "done"
```

# Update
```js
assert.equal(doc.querySelector(".page").textContent, page);
assert.equal(doc.querySelector("p, .edit").textContent, text);
```
