# Render `{"label":"a"}`
```html
<p>
  ok
</p>
```

# Update `{"error":{"status":404},"label":"b"}`
```html
<b>
  b
</b>
```
## Change
```
REMOVE: p
INSERT: b
```

# Update `{"error":{"status":500},"label":"c"}`
```html
<i>
  c
</i>
```
## Change
```
REMOVE: b
INSERT: i
```

# Update `{"label":"d"}`
```html
<p>
  ok
</p>
```
## Change
```
REMOVE: i
INSERT: p
UPDATE: p::text " " => "ok"
```
