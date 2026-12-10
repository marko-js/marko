# Render `{"on":true,"x":"x","title":"t"}`
```html
<button>
  s
</button>
<div>
  tAx
</div>
```

# Update `{"on":false,"x":"x","title":"t"}`
```html
<button>
  s
</button>
<div>
  tB0
</div>
```
## Change
```
REMOVE: div::text("A")
REMOVE: div::text("x")
INSERT: div::text("B"), div::text("0")
UPDATE: div::text@2 "" => "0"
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  s
</button>
<div>
  tB1
</div>
```
## Change
```
UPDATE: div::text@2 "0" => "1"
```

# Update `{"on":true,"x":"y","title":"u"}`
```html
<button>
  s
</button>
<div>
  uAy
</div>
```
## Change
```
REMOVE: div::text("1")
REMOVE: div::text("B")
UPDATE: div::text@0 "t" => "u"
INSERT: div::text("A"), div::text("y")
UPDATE: div::text@2 "" => "y"
```

# Update
```js
d.querySelector("button").click();
```
