# Render `{"items":[{"id":"a","start":true}]}`
```html
<i>
  a X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
```

# Update `{"items":[{"id":"a","start":true},{"id":"b","start":true},{"id":"c","start":false}]}`
```html
<i>
  a X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
<i>
  b X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
<i>
  c x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: i:nth-of-type(2), b:nth-of-type(2)
UPDATE: i:nth-of-type(2)::text@2 "" => "X"
UPDATE: b:nth-of-type(2)::text " " => "Xtrue"
INSERT: button:nth-of-type(2)
INSERT: i:nth-of-type(3), b:nth-of-type(3)
UPDATE: i:nth-of-type(3)::text@2 "" => "x"
UPDATE: b:nth-of-type(3)::text " " => "xfalse"
INSERT: button:nth-of-type(3)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<i>
  a x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
<i>
  b X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
<i>
  c x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: i:nth-of-type(1)::text@2 "X" => "x"
UPDATE: b:nth-of-type(1)::text "Xtrue" => "xfalse"
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<i>
  a x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
<i>
  b x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
<i>
  c x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: i:nth-of-type(2)::text@2 "X" => "x"
UPDATE: b:nth-of-type(2)::text "Xtrue" => "xfalse"
```

# Update `{"items":[{"id":"c","start":false},{"id":"d","start":true}]}`
```html
<i>
  c x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
<i>
  d X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: button
REMOVE: button
REMOVE: i
REMOVE: i
INSERT: i:nth-of-type(2), b:nth-of-type(2)
UPDATE: i:nth-of-type(2)::text@2 "" => "X"
UPDATE: b:nth-of-type(2)::text " " => "Xtrue"
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<i>
  c x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
<i>
  d x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: i:nth-of-type(2)::text@2 "X" => "x"
UPDATE: b:nth-of-type(2)::text "Xtrue" => "xfalse"
```
