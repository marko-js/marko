# Render `{"fail":false,"label":"a"}`
```html
<button>
  0
</button>
<p>
  ok
</p>
<p>
  ok
</p>
```

# Update `{"fail":true,"label":"b"}`
```html
<button>
  0
</button>
<em>
  b 0
</em>
<b>
  SHOWN_message
</b>
<i>
  b 0
</i>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: em
UPDATE: em::text@2 "" => "0"
INSERT: b, i
UPDATE: i::text@2 "" => "0"
```

# Update `{"fail":true,"label":"c"}`
```html
<button>
  0
</button>
<em>
  c 0
</em>
<b>
  SHOWN_message
</b>
<i>
  c 0
</i>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: i
INSERT: em
UPDATE: em::text@2 "" => "0"
INSERT: b, i
UPDATE: i::text@2 "" => "0"
```

# Update
```js
container.querySelector("button").click();
```
```html
<button>
  1
</button>
<em>
  c 1
</em>
<b>
  SHOWN_message
</b>
<i>
  c 1
</i>
```
## Change
```
UPDATE: button::text "0" => "1"
UPDATE: em::text@2 "0" => "1"
UPDATE: i::text@2 "0" => "1"
```

# Update `{"fail":true,"label":"e"}`
```html
<button>
  1
</button>
<em>
  e 1
</em>
<b>
  SHOWN_message
</b>
<i>
  e 1
</i>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: i
INSERT: em
UPDATE: em::text@2 "" => "1"
INSERT: b, i
UPDATE: i::text@2 "" => "1"
```

# Update `{"fail":false,"label":"d"}`
```html
<button>
  1
</button>
<p>
  ok
</p>
<p>
  ok
</p>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: i
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "ok"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "ok"
```
