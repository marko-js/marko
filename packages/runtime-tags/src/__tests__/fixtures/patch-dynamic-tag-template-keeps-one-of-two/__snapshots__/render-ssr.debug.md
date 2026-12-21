# Render `{"on":false,"shown":"SECRET_a","kept":"a"}`
```html
<p>
  none
</p>
```

# Update `{"on":true,"shown":"SECRET_bb","kept":"b"}`
```html
<button>
  open
</button>
<b>
  9
</b>
```
## Change
```
REMOVE: p
INSERT: button
INSERT: b
UPDATE: b::text " " => "9"
```

# Update `{"on":true,"shown":"SECRET_ccc","kept":"c"}`
```html
<button>
  open
</button>
<b>
  10
</b>
```
## Change
```
UPDATE: b::text "9" => "10"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  open
</button>
<b>
  10
</b>
<i>
  c
</i>
```
## Change
```
INSERT: i
UPDATE: i::text " " => "c"
```
