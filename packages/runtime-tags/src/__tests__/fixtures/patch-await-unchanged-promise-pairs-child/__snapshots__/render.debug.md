# Render `{"label":"a"}`
```html
<p>
  a
</p>
<button>
  set
</button>
```

# Update
```html
<p>
  a
</p>
<button>
  set
</button>
<span>
  2
</span>
```
## Change
```
INSERT: span
INSERT: span::text("2")
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  a
</p>
<button>
  set
</button>
<span>
  6
</span>
```
## Change
```
UPDATE: span::text "2" => "6"
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
<button>
  set
</button>
<span>
  6
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
