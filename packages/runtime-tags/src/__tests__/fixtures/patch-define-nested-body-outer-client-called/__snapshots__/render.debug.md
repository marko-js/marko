# Render `{"label":"a"}`
```html
<button>
  toggle
</button>
<span>
  a
</span>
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
INSERT: p
UPDATE: p::text " " => "a"
```

# Update `{"label":"b"}`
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

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  b
</span>
```
## Change
```
REMOVE: p
```

# Update `{"label":"c"}`
```html
<button>
  toggle
</button>
<span>
  c
</span>
```
## Change
```
UPDATE: span::text "b" => "c"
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
  c
</p>
<span>
  c
</span>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "c"
```
