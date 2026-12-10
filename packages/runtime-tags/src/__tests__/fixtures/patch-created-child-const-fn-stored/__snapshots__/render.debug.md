# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<output>
  f:b
</output>
<pre>
  new:f:b
</pre>
<button>
  toggle
</button>
```
## Change
```
INSERT: output, pre, button
INSERT: output::text("f:b")
INSERT: pre::text("new:f:b")
```

# Update `{"show":true,"label":"c"}`
```html
<output>
  f:c
</output>
<pre>
  new:f:c
</pre>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("f:b")
INSERT: output::text("f:c")
REMOVE: pre::text("new:f:b")
INSERT: pre::text("new:f:c")
```

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  -
</output>
<pre>
  new:-
</pre>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("f:c")
INSERT: output::text("-")
REMOVE: pre::text("new:f:c")
INSERT: pre::text("new:-")
```

# Update `{"show":true,"label":"d"}`
