# Render `{"items":["a"],"value":{"value":"x"}}`
```html
loading a
<button>
  +
</button>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<p>
  a:x:1
</p>
<button>
  +
</button>
```
## Change
```
REMOVE: ::text("a")
REMOVE: ::text("loading ")
INSERT: p
INSERT: p::text("a")
INSERT: p::text(":")
INSERT: p::text("x")
INSERT: p::text(":")
INSERT: p::text("1")
UPDATE: p::text@4 "0" => "1"
```

# Update `{"items":["a","b"],"value":{"value":"y"}}`
```html
<p>
  a:y:1
</p>
<p>
  b:y:1
</p>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@2 "x" => "y"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text@4 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  a:y:2
</p>
<p>
  b:y:2
</p>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@4 "1" => "2"
UPDATE: p:nth-of-type(2)::text@4 "1" => "2"
```

# Update `{"items":["c"],"value":{"value":"z"}}`
```html
<p>
  c:z:2
</p>
<button>
  +
</button>
```
## Change
```
INSERT: ::text("loading "), ::text("c")
REMOVE: ::text("c")
REMOVE: ::text("loading ")
REMOVE: p
REMOVE: p
INSERT: p
UPDATE: ::text "" => "c"
```
