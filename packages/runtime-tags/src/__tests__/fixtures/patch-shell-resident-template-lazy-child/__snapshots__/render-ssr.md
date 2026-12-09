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
  b:0
</button>
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
INSERT: i, button:nth-of-type(1)
UPDATE: i::text " " => "b"
UPDATE: button:nth-of-type(1)::text@0 "" => "b"
UPDATE: button:nth-of-type(1)::text@2 "" => "0"
```
