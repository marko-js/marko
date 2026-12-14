# Render `{"title":"a"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  call
</button>
```

# Update `{"title":"b"}`

# Update
```js
document.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:b
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: #out::text("v:b")
```

# Update assertOutput

# Update `{"title":"c"}`

# Update
```js
document.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:c
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
REMOVE: #out::text("v:b")
INSERT: #out::text("v:c")
```

# Update assertOutput
