# Render `{"items":[{"id":"a","x":1,"y":1},{"id":"b","x":1,"y":1}]}`
```html
<pre>
  a:1
</pre>
<pre>
  a:1
</pre>
```
## Console
```
LOG "new:a:1"
LOG "new:a:1"
```

# Update `{"items":[{"id":"a","x":1,"y":2},{"id":"b","x":1,"y":1}]}`

# Update `{"items":[{"id":"b","x":1,"y":3},{"id":"a","x":1,"y":2},{"id":"c","x":1,"y":1}]}`
```html
<pre>
  a:1
</pre>
<pre>
  a:1
</pre>
<pre>
  a:1
</pre>
```
## Change
```
REMOVE: pre
INSERT: pre:nth-of-type(1)
INSERT: pre:nth-of-type(3)
INSERT: pre:nth-of-type(3)::text("a:1")
```
## Console
```
LOG "new:a:1"
```

# Update `{"items":[{"id":"b","x":1,"y":3},{"id":"a","x":1,"y":2},{"id":"c","x":1,"y":4}]}`
