# Render `{"on":false,"note":"a"}`
```html
<div>
  <b>
    fixed a
  </b>
</div>
```

# Update `{"on":true,"note":"b"}`
```html
<button>
  toggle
</button>
<b>
  fixed b
</b>
```
## Change
```
REMOVE: div
INSERT: button
INSERT: b
UPDATE: b::text@0 "" => "fixed"
UPDATE: b::text@6 "" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  fixed b
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "fixed"
UPDATE: b::text@6 "" => "b"
```

# Update `{"on":true,"note":"c"}`
```html
<button>
  toggle
</button>
<b>
  fixed c
</b>
```
## Change
```
UPDATE: b::text@6 "b" => "c"
```
