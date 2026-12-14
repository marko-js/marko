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
<span>
  3
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("2")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("3")
```
## Console
```
LOG 1 "a"
LOG 2 "a"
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
<span>
  7
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text "2" => "6"
UPDATE: span:nth-of-type(2)::text "3" => "7"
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
<span>
  7
</span>
```
## Change
```
UPDATE: p::text "a" => "b"
```
## Console
```
LOG 1 "b"
LOG 2 "b"
```
