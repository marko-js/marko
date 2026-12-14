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
  3
</span>
<span>
  4
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("3")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("4")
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
  7
</span>
<span>
  8
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text "3" => "7"
UPDATE: span:nth-of-type(2)::text "4" => "8"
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
  7
</span>
<span>
  8
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
