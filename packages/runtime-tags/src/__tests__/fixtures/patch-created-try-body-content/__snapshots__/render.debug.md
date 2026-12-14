# Render `{"show":false,"alt":false,"label":"a"}`
```html
<button>
  0
</button>
```

# Update `{"show":true,"alt":true,"label":"b"}`
```html
<button>
  0
</button>
<p>
  ok
</p>
<em>
  A b
</em>
```
## Change
```
INSERT: p, em
UPDATE: p::text " " => "ok"
```

# Update `{"show":true,"alt":false,"label":"c"}`
```html
<button>
  0
</button>
<p>
  ok
</p>
<i>
  B c
</i>
```
## Change
```
REMOVE: em
INSERT: i
UPDATE: i::text@2 "" => "c"
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  1
</button>
<p>
  ok
</p>
<i>
  B c
</i>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"show":false,"alt":true,"label":"d"}`
```html
<button>
  1
</button>
```
## Change
```
REMOVE: i
REMOVE: p
```

# Update `{"show":true,"alt":true,"label":"e"}`
```html
<button>
  1
</button>
<p>
  ok
</p>
<em>
  A e
</em>
```
## Change
```
INSERT: p, em
UPDATE: p::text " " => "ok"
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  2
</button>
<em>
  A e
</em>
```
## Change
```
REMOVE: em
REMOVE: p
UPDATE: button::text "1" => "2"
INSERT: em
UPDATE: em::text@2 "" => "e"
```

# Update `{"show":true,"alt":false,"label":"f"}`
```html
<button>
  2
</button>
<i>
  B f
</i>
```
## Change
```
INSERT: i
INSERT: p
REMOVE: em
REMOVE: i
REMOVE: p
INSERT: i
UPDATE: i::text@2 "" => "f"
UPDATE: i::text@2 "" => "f"
```
