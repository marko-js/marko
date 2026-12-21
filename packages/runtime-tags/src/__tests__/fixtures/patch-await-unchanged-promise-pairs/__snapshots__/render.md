# Render `{"label":"a"}`
```html
<button>
  set
</button>
<p>
  a
</p>
```

# Update
```html
<button>
  set
</button>
<p>
  a
</p>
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
<button>
  set
</button>
<p>
  a
</p>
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
<button>
  set
</button>
<p>
  b
</p>
<span>
  6
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
