# Render `{"x":1,"y":1}`
```html
<pre>
  a:1
</pre>
```
## Console
```
LOG "new:a:1"
```

# Update `{"x":1,"y":2}`

# Update `{"x":2,"y":2}`
```html
<pre>
  a:2
</pre>
```
## Change
```
REMOVE: pre::text("a:1")
INSERT: pre::text("a:2")
```
## Console
```
LOG "new:a:2"
```

# Update `{"x":2,"y":-1}`
```html
<pre>
  b
</pre>
```
## Change
```
REMOVE: pre::text("a:2")
INSERT: pre::text("b")
```
## Console
```
LOG "new:b"
```
