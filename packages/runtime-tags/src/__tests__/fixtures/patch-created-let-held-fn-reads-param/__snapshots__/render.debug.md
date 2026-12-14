# Render `{"show":false,"title":"a"}`
```html
<output
  id="out"
/>
```

# Update `{"show":true,"title":"b"}`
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
## Change
```
INSERT: .call
```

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

# Update `{"show":true,"title":"c"}`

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
