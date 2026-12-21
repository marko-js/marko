# Render `{"label":"first","value":{}}`
```html
<button>
  0
</button>
<i>
  first
</i>
<em>
  ok
</em>
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  1
</button>
<p>
  local
</p>
```
## Change
```
REMOVE: em
REMOVE: i
UPDATE: button::text "0" => "1"
INSERT: p
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  2
</button>
<p>
  local
</p>
```
## Change
```
UPDATE: button::text "1" => "2"
```

# Update `{"label":"second","value":{"value":{}}}`
```html
<button>
  2
</button>
<p>
  server
</p>
```
## Change
```
REMOVE: p
INSERT: p
```

# Update
```js
assert.equal(doc.querySelector("p")?.textContent, "server");
```
