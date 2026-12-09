# Render `{"items":[{"id":"a","x":1,"y":1,"show":true},{"id":"b","x":1,"y":1,"show":false}]}`
```html
<pre>
  a:1
</pre>
```
## Console
```
LOG "new:a:1"
```

# Update `{"items":[{"id":"a","x":1,"y":2,"show":true},{"id":"b","x":1,"y":2,"show":true}]}`
```html
<pre>
  a:1
</pre>
<pre>
  a:1
</pre>
```
## Change
```
INSERT: pre:nth-of-type(2)
INSERT: pre:nth-of-type(2)::text("a:1")
```
## Console
```
LOG "new:a:1"
```

# Update `{"items":[{"id":"a","x":1,"y":3,"show":true},{"id":"b","x":1,"y":3,"show":true},{"id":"c","x":1,"y":3,"show":true}]}`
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
INSERT: pre:nth-of-type(3)
INSERT: pre:nth-of-type(3)::text("a:1")
```
## Console
```
LOG "new:a:1"
```
