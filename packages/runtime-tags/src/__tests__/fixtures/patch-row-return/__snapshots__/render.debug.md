# Render `{"list":[{"id":1,"cents":500},{"id":2,"cents":1500}]}`
```html
<button>
  Next
</button>
<b>
  500
</b>
<em>
  cheap
</em>
<b>
  1500
</b>
<em>
  expensive
</em>
<b>
  500
</b>
<em>
  cheap
</em>
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  Next
</button>
<b>
  500
</b>
<em>
  cheap
</em>
<b>
  1500
</b>
<em>
  expensive
</em>
<b>
  1500
</b>
<em>
  expensive
</em>
```
## Change
```
UPDATE: b:nth-of-type(3)::text "500" => "1500"
UPDATE: em:nth-of-type(3)::text "cheap" => "expensive"
```

# Update `{"list":[{"id":1,"cents":2500},{"id":3,"cents":800}]}`
```html
<button>
  Next
</button>
<b>
  2500
</b>
<em>
  expensive
</em>
<b>
  800
</b>
<em>
  cheap
</em>
<b>
  800
</b>
<em>
  cheap
</em>
```
## Change
```
REMOVE: ::text(" ")
REMOVE: b
REMOVE: em
UPDATE: b:nth-of-type(1)::text "500" => "2500"
UPDATE: em:nth-of-type(1)::text "cheap" => "expensive"
INSERT: b:nth-of-type(2), ::text(" "), em:nth-of-type(2)
UPDATE: b:nth-of-type(3)::text "1500" => "800"
UPDATE: em:nth-of-type(3)::text "expensive" => "cheap"
```
