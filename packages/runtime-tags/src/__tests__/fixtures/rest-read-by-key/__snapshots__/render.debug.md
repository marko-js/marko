# Render
```html
<p>
  1 label1
</p>
<p>
  label1 shadow
</p>
<p>
  1 1 1
</p>
<p>
  1 {"f":1,"deep":{"h":1,"i":1}}
</p>
<p>
  1 {"i":1}
</p>
<p>
  1
</p>
<p>
  {"f":1,"deep":{"h":1,"i":1}}
</p>
<p>
  unread
</p>
<button>
  Update
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  2 label2
</p>
<p>
  label2 shadow
</p>
<p>
  2 2 2
</p>
<p>
  2 {"f":2,"deep":{"h":2,"i":2}}
</p>
<p>
  2 {"i":2}
</p>
<p>
  2
</p>
<p>
  {"f":2,"deep":{"h":2,"i":2}}
</p>
<p>
  unread
</p>
<button>
  Update
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@0 "1" => "2"
UPDATE: p:nth-of-type(1)::text@2 "label1" => "label2"
UPDATE: p:nth-of-type(2)::text@0 "label1" => "label2"
UPDATE: p:nth-of-type(3)::text@0 "1" => "2"
UPDATE: p:nth-of-type(3)::text@2 "1" => "2"
UPDATE: p:nth-of-type(3)::text@4 "1" => "2"
UPDATE: p:nth-of-type(4)::text@0 "1" => "2"
UPDATE: p:nth-of-type(4)::text@2 "{\"f\":1,\"deep\":{\"h\":1,\"i\":1}}" => "{\"f\":2,\"deep\":{\"h\":2,\"i\":2}}"
UPDATE: p:nth-of-type(5)::text@0 "1" => "2"
UPDATE: p:nth-of-type(5)::text@2 "{\"i\":1}" => "{\"i\":2}"
UPDATE: p:nth-of-type(6)::text "1" => "2"
UPDATE: p:nth-of-type(7)::text "{\"f\":1,\"deep\":{\"h\":1,\"i\":1}}" => "{\"f\":2,\"deep\":{\"h\":2,\"i\":2}}"
```
