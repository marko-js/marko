# Render `{"items":[{"id":1,"data":{"name":"a","x":1,"y":1}}]}`
```html
<button>
  a
</button>
<p>
  a1:x+y
</p>
<button>
  a
</button>
<p>
  a1
</p>
```

# Update `{"items":[{"id":1,"data":{"name":"b","x":2}}]}`
```html
<button>
  b
</button>
<p>
  b2:x
</p>
<button>
  b
</button>
<p>
  b2
</p>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "a" => "b"
UPDATE: p:nth-of-type(1)::text "a1:x+y" => "b2:x"
UPDATE: button:nth-of-type(2)::text "a" => "b"
UPDATE: p:nth-of-type(2)::text "a1" => "b2"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  b
</button>
<button>
  b
</button>
```
## Change
```
REMOVE: p
REMOVE: p
```

# Update `{"items":[{"id":1,"data":{"name":"c","x":3,"z":3}},{"id":2,"data":{"name":"d","x":4}}]}`
```html
<button>
  c
</button>
<button>
  d
</button>
<p>
  d4:x
</p>
<button>
  c
</button>
<button>
  d
</button>
<p>
  d4
</p>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "b" => "c"
INSERT: button:nth-of-type(2), p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "d4:x"
UPDATE: button:nth-of-type(3)::text "b" => "c"
INSERT: button:nth-of-type(4), p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "d4"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  c
</button>
<p>
  c3:x+z
</p>
<button>
  d
</button>
<button>
  c
</button>
<p>
  c3
</p>
<button>
  d
</button>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "c3:x+z"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "c3"
```
