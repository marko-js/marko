# Render `{"which":true,"title":"a"}`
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

# Update `{"which":true,"title":"b"}`

# Update
```js
d.querySelector(".call").click();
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

# Update `{"which":false,"title":"c"}`

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  w:c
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
INSERT: #out::text("w:c")
```
