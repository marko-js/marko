# Render `{"x":1,"y":1,"show":true}`
```html
<p>
  1
</p>
<pre>
  f:1
</pre>
```
## Console
```
LOG "new:f:1"
```

# Update `{"x":1,"y":2,"show":true}`
```html
<p>
  2
</p>
<pre>
  f:1
</pre>
```
## Change
```
UPDATE: p::text "1" => "2"
```

# Update `{"x":2,"y":2,"show":true}`
```html
<p>
  2
</p>
<pre>
  f:2
</pre>
```
## Change
```
REMOVE: pre::text("f:1")
INSERT: pre::text("f:2")
```
## Console
```
LOG "new:f:2"
```

# Update `{"x":2,"y":2,"show":true}`
