# Render `{"on":false,"tag":"em"}`

# Update `{"on":true,"tag":"em"}`
```html
<b>
  1
</b>
<em>
  2
</em>
<button>
  t
</button>
```
## Change
```
INSERT: b, em, button
UPDATE: b::text " " => "1"
```

# Update
```js
d.querySelector("button").click();
```
```html
<i>
  1
</i>
<em>
  2
</em>
<button>
  t
</button>
```
## Change
```
REMOVE: b
INSERT: i
UPDATE: i::text " " => "1"
```

# Update `{"on":true,"tag":"strong"}`
```html
<i>
  1
</i>
<strong>
  2
</strong>
<button>
  t
</button>
```
## Change
```
REMOVE: em
INSERT: strong
UPDATE: strong::text " " => "2"
```

# Update
```js
d.querySelector("button").click();
```
```html
<b>
  1
</b>
<strong>
  2
</strong>
<button>
  t
</button>
```
## Change
```
REMOVE: i
INSERT: b
UPDATE: b::text " " => "1"
```
