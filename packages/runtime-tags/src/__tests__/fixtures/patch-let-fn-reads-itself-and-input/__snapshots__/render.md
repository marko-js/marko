# Render `{"x":1}`
```html
<pre>
  2
</pre>
<button>
  +
</button>
```

# Update `{"x":2}`

# Update
```js
document.querySelector("button").click();
```
```html
<pre>
  4
</pre>
<button>
  +
</button>
```
## Change
```
REMOVE: pre::text("2")
INSERT: pre::text("4")
```

# Update `{"x":3}`

# Update
```js
document.querySelector("button").click();
```
```html
<pre>
  6
</pre>
<button>
  +
</button>
```
## Change
```
REMOVE: pre::text("4")
INSERT: pre::text("6")
```
