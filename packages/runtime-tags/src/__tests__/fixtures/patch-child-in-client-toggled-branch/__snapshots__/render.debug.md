# Render `{"value":"a"}`
```html
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  a
</p>
<span>
  a
</span>
```
## Change
```
INSERT: p, span
UPDATE: p::text " " => "a"
UPDATE: span::text " " => "a"
```
## Console
```
LOG "value" "a"
```

# Update `{"value":"b"}`
```html
<button>
  toggle
</button>
<p>
  b
</p>
<span>
  b
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
UPDATE: span::text "a" => "b"
```
## Console
```
LOG "value" "b"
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
REMOVE: p
REMOVE: span
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  b
</p>
<span>
  b
</span>
```
## Change
```
INSERT: p, span
UPDATE: p::text " " => "b"
UPDATE: span::text " " => "b"
```
## Console
```
LOG "value" "b"
```

# Update `{"value":"c"}`
```html
<button>
  toggle
</button>
<p>
  c
</p>
<span>
  c
</span>
```
## Change
```
UPDATE: p::text "b" => "c"
UPDATE: span::text "b" => "c"
```
## Console
```
LOG "value" "c"
```
