# Render `{"flag":true,"x":1,"y":1}`
```html
<pre>
  a:1
</pre>
```
## Console
```
LOG "new:a:1"
```

# Update `{"flag":true,"x":1,"y":2}`

# Update `{"flag":true,"x":2,"y":2}`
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

# Update `{"flag":false,"x":2,"y":2}`
```html
<pre>
  b:2
</pre>
```
## Change
```
REMOVE: pre::text("a:2")
INSERT: pre::text("b:2")
```
## Console
```
LOG "new:b:2"
```

# Update `{"flag":false,"x":3,"y":2}`

# Update `{"flag":false,"x":3,"y":3}`
```html
<pre>
  b:3
</pre>
```
## Change
```
REMOVE: pre::text("b:2")
INSERT: pre::text("b:3")
```
## Console
```
LOG "new:b:3"
```
