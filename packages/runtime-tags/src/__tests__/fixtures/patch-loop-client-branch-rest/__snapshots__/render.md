# Render `{"items":[{"id":"a","x":1}]}`
```html
<button>
  a
</button>
<p>
  a:x
</p>
```

# Update `{"items":[{"id":"a","x":1,"y":2}]}`
```html
<button>
  a
</button>
<p>
  a:x+y
</p>
```
## Change
```
UPDATE: p::text "a:x" => "a:x+y"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  a
</button>
<i>
  1:id+y
</i>
```
## Change
```
REMOVE: p
INSERT: i
UPDATE: i::text " " => "1:id+y"
```

# Update `{"items":[{"id":"a","z":3},{"id":"b","w":4}]}`
```html
<button>
  a
</button>
<i>
  undefined:id+z
</i>
<button>
  b
</button>
<p>
  b:w
</p>
```
## Change
```
UPDATE: i::text "1:id+y" => "undefined:id+z"
INSERT: button:nth-of-type(2), p
UPDATE: p::text " " => "b:w"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  a
</button>
<p>
  a:z
</p>
<button>
  b
</button>
<p>
  b:w
</p>
```
## Change
```
REMOVE: i
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "a:z"
```
