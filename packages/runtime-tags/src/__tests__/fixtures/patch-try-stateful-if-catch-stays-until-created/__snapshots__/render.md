# Render `{"show":true,"title":"a","data":{}}`
```html
<button>
  toggle
</button>
caught
```

# Update `{"show":true,"title":"b","data":{"label":"ok"}}`
```html
<button>
  toggle
</button>
<h2>
  b
</h2>
<button>
  log
</button>
<p>
  2
</p>
```
## Change
```
REMOVE: ::text("caught")
INSERT: h2, button:nth-of-type(2)
UPDATE: h2::text " " => "b"
INSERT: p
UPDATE: p::text " " => "2"
```

# Update `{"show":false}`
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: button
REMOVE: h2
REMOVE: p
```

# Update `{"show":true,"title":"c","data":{"label":"ok"}}`
```html
<button>
  toggle
</button>
<h2>
  c
</h2>
<button>
  log
</button>
<p>
  2
</p>
```
## Change
```
INSERT: h2, button:nth-of-type(2)
INSERT: p
UPDATE: p::text " " => "2"
```

# Update `{"show":true,"title":"d","data":{}}`
```html
<button>
  toggle
</button>
caught
```
## Change
```
REMOVE: button
REMOVE: h2
REMOVE: p
INSERT: ::text("caught")
UPDATE: h2::text "c" => "d"
```

# Update `{"show":true,"title":"e","data":{"label":"ok"}}`
```html
<button>
  toggle
</button>
<h2>
  e
</h2>
<button>
  log
</button>
<p>
  2
</p>
```
## Change
```
REMOVE: ::text("caught")
INSERT: h2, button:nth-of-type(2)
UPDATE: h2::text " " => "e"
INSERT: p
UPDATE: p::text " " => "2"
```
