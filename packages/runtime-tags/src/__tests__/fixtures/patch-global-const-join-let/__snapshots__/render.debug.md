# Render `{"$global":{"flag":true,"user":{"name":"a"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<b>
  shown
</b>
<i>
  chained
</i>
<u>
  whole
</u>
<p>
  a
</p>
```

# Update `{"$global":{"flag":false,"user":{"name":"b"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<p>
  b
</p>
```
## Change
```
REMOVE: b
REMOVE: i
REMOVE: u
UPDATE: p::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  -
</p>
```
## Change
```
UPDATE: p::text "b" => "-"
```

# Update `{"$global":{"flag":true,"user":{"name":"c"},"serializedGlobals":["flag","user"]}}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  shown
</b>
<i>
  chained
</i>
<u>
  whole
</u>
<p>
  c
</p>
```
## Change
```
INSERT: b
INSERT: i
INSERT: u
UPDATE: p::text "-" => "c"
```

# Update `{"$global":{"flag":false,"user":{"name":"d"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<p>
  d
</p>
```
## Change
```
REMOVE: b
REMOVE: i
REMOVE: u
UPDATE: p::text "c" => "d"
```
