# Render `{"mode":"a","x":0}`
```html
<pre>
  new:a0;
</pre>
<button>
  inc
</button>
```

# Update `{"mode":"b","x":0}`
```html
<pre>
  new:a0;new:b0;
</pre>
<button>
  inc
</button>
```
## Change
```
REMOVE: pre::text("new:a0;")
INSERT: pre::text("new:a0;new:b0;")
```

# Update
```js
document.querySelector("button").click();
```
```html
<pre>
  new:a0;new:b0;new:b1;
</pre>
<button>
  inc
</button>
```
## Change
```
REMOVE: pre::text("new:a0;new:b0;")
INSERT: pre::text("new:a0;new:b0;new:b1;")
```

# Update `{"mode":"b","x":1}`

# Update `{"mode":"a","x":1}`
```html
<pre>
  new:a0;new:b0;new:b1;new:a1;
</pre>
<button>
  inc
</button>
```
## Change
```
REMOVE: pre::text("new:a0;new:b0;new:b1;")
INSERT: pre::text("new:a0;new:b0;new:b1;new:a1;")
```

# Update
```js
document.querySelector("button").click();
```
```html
<pre>
  new:a0;new:b0;new:b1;new:a1;new:a2;
</pre>
<button>
  inc
</button>
```
## Change
```
REMOVE: pre::text("new:a0;new:b0;new:b1;new:a1;")
INSERT: pre::text("new:a0;new:b0;new:b1;new:a1;new:a2;")
```

# Update `{"mode":"a","x":2}`
