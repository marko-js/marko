# Render `{"items":[{"id":1,"name":"a","x":1,"y":1}],"pairs":[["f",1,2]]}`
```html
<button>
  1
</button>
<p>
  a1:x+y:y
</p>
<button>
  f
</button>
<p>
  1:2
</p>
```

# Update `{"items":[{"id":1,"name":"b","x":2,"z":2}],"pairs":[["g",3,4,5]]}`
```html
<button>
  1
</button>
<p>
  b2:x+z:z
</p>
<button>
  g
</button>
<p>
  3:4+5
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "a1:x+y:y" => "b2:x+z:z"
UPDATE: button:nth-of-type(2)::text "f" => "g"
UPDATE: p:nth-of-type(2)::text "1:2" => "3:4+5"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  1
</button>
<button>
  g
</button>
```
## Change
```
REMOVE: p
REMOVE: p
```

# Update `{"items":[{"id":1,"name":"c","x":3,"y":3,"z":3},{"id":2,"name":"d","x":4}],"pairs":[["h",6]]}`
```html
<button>
  1
</button>
<button>
  2
</button>
<p>
  d4:x:
</p>
<button>
  h
</button>
```
## Change
```
INSERT: button:nth-of-type(2), p
UPDATE: p::text " " => "d4:x:"
UPDATE: button:nth-of-type(3)::text "g" => "h"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  1
</button>
<p>
  c3:x+y+z:y+z
</p>
<button>
  2
</button>
<button>
  h
</button>
<p>
  6:
</p>
```
## Change
```
REMOVE: p
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "c3:x+y+z:y+z"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "6:"
```
