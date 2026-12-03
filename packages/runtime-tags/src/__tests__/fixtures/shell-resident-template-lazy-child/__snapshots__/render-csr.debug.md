# Render `{"which":true,"label":"a"}`
```html
<b>
  a
</b>
<button>
  toggle
</button>
```

# Update `{"which":false,"label":"b"}`
```html
<i>
  b
</i>
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
INSERT: i
UPDATE: i::text " " => "b"
```

# Update
```html
<i>
  b
</i>
<button>
  b:0
</button>
<button>
  toggle
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
```
