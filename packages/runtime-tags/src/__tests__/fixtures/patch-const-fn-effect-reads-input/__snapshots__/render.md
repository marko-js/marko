# Render `{"x":"a"}`
```html
<pre>
  new:a;
</pre>
```

# Update `{"x":"b"}`
```html
<pre>
  new:a;new:b;
</pre>
```
## Change
```
REMOVE: pre::text("new:a;")
INSERT: pre::text("new:a;new:b;")
```

# Update `{"x":"b"}`

# Update `{"x":"c"}`
```html
<pre>
  new:a;new:b;new:c;
</pre>
```
## Change
```
REMOVE: pre::text("new:a;new:b;")
INSERT: pre::text("new:a;new:b;new:c;")
```
