# Render `{"step":1}`
```html
<pre>
  new:2;
</pre>
```

# Update `{"step":2}`
```html
<pre>
  new:2;new:4;
</pre>
```
## Change
```
REMOVE: pre::text("new:2;")
INSERT: pre::text("new:2;new:4;")
```

# Update `{"step":2}`
