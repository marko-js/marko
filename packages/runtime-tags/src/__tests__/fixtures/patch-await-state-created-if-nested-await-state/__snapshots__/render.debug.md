# Render `{"show":false,"label":"a"}`
```html
<button>
  1
</button>
```

# Update `{"show":true,"label":"b"}`
```html
<button>
  1
</button>
<p>
  1
</p>
<b>
  k
</b>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "1"
INSERT: b
UPDATE: b::text " " => "k"
```
