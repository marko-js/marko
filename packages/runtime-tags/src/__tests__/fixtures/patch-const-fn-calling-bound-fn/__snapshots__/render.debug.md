# Render `{"k":1,"w":1,"on":true,"x":1}`
```html
<pre>
  a:p11
</pre>
```
## Console
```
LOG "new:a:p11"
```

# Update `{"k":1,"w":2,"on":true,"x":1}`
```html
<pre>
  a:p12
</pre>
```
## Change
```
REMOVE: pre::text("a:p11")
INSERT: pre::text("a:p12")
```
## Console
```
LOG "new:a:p12"
```

# Update `{"k":2,"w":2,"on":true,"x":1}`
