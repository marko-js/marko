# Render `{"label":"a"}`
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

# Update `{"label":"b"}`

# Update
```js
container.querySelector("button").click();
```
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
UPDATE: button::text "0" => "1"
```

# Update
```js
container.querySelector("button").click();
```
```html
<button>
  2
</button>
<em>
  b
</em>
<b>
  SHOWN_message
</b>
<i>
  b
</i>
```
## Change
```
REMOVE: p
REMOVE: p
UPDATE: button::text "1" => "2"
INSERT: em
UPDATE: em::text " " => "b"
INSERT: b
INSERT: i
UPDATE: i::text " " => "b"
```

# Update `{"label":"c"}`
```html
<button>
  2
</button>
<em>
  c
</em>
<b>
  SHOWN_message
</b>
<i>
  c
</i>
```
## Change
```
INSERT: p
INSERT: p
REMOVE: b
REMOVE: em
REMOVE: i
REMOVE: p
REMOVE: p
INSERT: em
UPDATE: em::text " " => "c"
INSERT: b
INSERT: i
UPDATE: i::text " " => "c"
```
