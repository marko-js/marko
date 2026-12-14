# Render `{"on":true,"x":"x","title":"t"}`
```html
<button>
  s
</button>
Ax
<span>
  t
</span>
```

# Update `{"on":false,"x":"x","title":"t"}`
```html
<button>
  s
</button>
B0
<span>
  t
</span>
```
## Change
```
REMOVE: ::text("A")
REMOVE: ::text("x")
INSERT: ::text("B"), ::text("0")
UPDATE: ::text@1 "" => "0"
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  s
</button>
B1
<span>
  t
</span>
```
## Change
```
UPDATE: ::text@1 "0" => "1"
```

# Update `{"on":true,"x":"y","title":"u"}`
```html
<button>
  s
</button>
Ay
<span>
  u
</span>
```
## Change
```
REMOVE: ::text("1")
REMOVE: ::text("B")
INSERT: ::text("A"), ::text("y")
UPDATE: ::text@1 "" => "y"
UPDATE: span::text "t" => "u"
```

# Update
```js
d.querySelector("button").click();
```
