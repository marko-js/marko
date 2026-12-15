# Render `{"on":true,"title":"a"}`
```html
<output
  id="out"
/>
<button>
  call
</button>
<p>
  a
</p>
```

# Update `{"on":true,"title":"b"}`
```html
<output
  id="out"
/>
<button>
  call
</button>
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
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
  call
</button>
<p>
  b
</p>
```
## Change
```
INSERT: #out::text("v:1")
```

# Update assertShown

# Update `{"on":true,"title":"c"}`
```html
<output
  id="out"
>
  v:1
</output>
<button>
  call
</button>
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "b" => "c"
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
  call
</button>
<p>
  c
</p>
```
## Change
```
REMOVE: #out::text("v:1")
INSERT: #out::text("v:2")
```

# Update assertShown
