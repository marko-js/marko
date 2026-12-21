# Render `{"users":[{"id":1,"name":"Ann"}],"labels":["!"]}`
```html
<button>
  toggle
</button>
<p>
  Ann!
</p>
```

# Update `{"users":[{"id":1,"name":"Bob"}],"labels":["!"]}`
```html
<button>
  toggle
</button>
<p>
  Bob!
</p>
```
## Change
```
UPDATE: p::text "Ann!" => "Bob!"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
```

# Update `{"users":[{"id":1,"name":"Cy"}],"labels":["!","?"]}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  Cy!
</p>
<p>
  Cy?
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "Cy!"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "Cy?"
```
