# Render `{"tag":"button","title":"a"}`
```html
<output
  id="out"
/>
<button>
  a
</button>
```

# Update `{"tag":"button","title":"b"}`
```html
<output
  id="out"
/>
<button>
  b
</button>
```
## Change
```
UPDATE: button::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  id="out"
>
  v:1
</output>
<button>
  b
</button>
```
## Change
```
INSERT: #out::text("v:1")
```

# Update assertShown

# Update `{"tag":"button","title":"c"}`
```html
<output
  id="out"
>
  v:1
</output>
<button>
  c
</button>
```
## Change
```
UPDATE: button::text "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  id="out"
>
  v:2
</output>
<button>
  c
</button>
```
## Change
```
REMOVE: #out::text("v:1")
INSERT: #out::text("v:2")
```

# Update assertShown
