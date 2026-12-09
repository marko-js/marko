# Render `{"items":[{"id":"a","start":true}]}`
```html
<b>
  a two
</b>
<button>
  flip
</button>
```

# Update `{"items":[{"id":"a","start":true},{"id":"b","start":true},{"id":"c","start":false}]}`
```html
<b>
  a two
</b>
<button>
  flip
</button>
<b>
  b two
</b>
<button>
  flip
</button>
<b>
  c one
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@2 "" => "two"
INSERT: button:nth-of-type(2)
INSERT: b:nth-of-type(3)
UPDATE: b:nth-of-type(3)::text@2 "" => "one"
INSERT: button:nth-of-type(3)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  a one
</b>
<button>
  flip
</button>
<b>
  b two
</b>
<button>
  flip
</button>
<b>
  c one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(1)::text@2 "two" => "one"
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  a one
</b>
<button>
  flip
</button>
<b>
  b one
</b>
<button>
  flip
</button>
<b>
  c one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(2)::text@2 "two" => "one"
```

# Update `{"items":[{"id":"c","start":false},{"id":"d","start":true}]}`
```html
<b>
  c one
</b>
<button>
  flip
</button>
<b>
  d two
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
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@2 "" => "two"
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  c one
</b>
<button>
  flip
</button>
<b>
  d one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(2)::text@2 "two" => "one"
```
