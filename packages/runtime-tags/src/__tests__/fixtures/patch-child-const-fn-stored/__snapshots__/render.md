# Render `{"label":"a"}`
```html
<output>
  f:a
</output>
<button>
  toggle
</button>
```

# Update `{"label":"b"}`
```html
<output>
  f:b
</output>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("f:a")
INSERT: output::text("f:b")
```

# Update assertShown

# Update `{"label":"c"}`
```html
<output>
  f:c
</output>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("f:b")
INSERT: output::text("f:c")
```

# Update assertShown

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  -
</output>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("f:c")
INSERT: output::text("-")
```

# Update assertShown

# Update `{"label":"d"}`

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  f:d
</output>
<button>
  toggle
</button>
```
## Change
```
REMOVE: output::text("-")
INSERT: output::text("f:d")
```

# Update assertShown
