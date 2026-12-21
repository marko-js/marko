# Render `{"result":"","message":"retry"}`
```html
<p>
  retry
</p>
```

# Update `{"result":"ready","message":""}`
```html
<em>
  ready
</em>
```
## Change
```
REMOVE: p
INSERT: em
UPDATE: em::text " " => "ready"
```

# Update `{"result":"","message":""}`
```html
unavailable
```
## Change
```
REMOVE: em
INSERT: ::text("unavailable")
```

# Update `{"result":"back","message":""}`
```html
<em>
  back
</em>
```
## Change
```
REMOVE: ::text("unavailable")
INSERT: em
UPDATE: em::text " " => "back"
```
