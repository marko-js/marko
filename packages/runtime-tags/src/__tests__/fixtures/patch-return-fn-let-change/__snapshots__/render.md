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
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:b1
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: #out::text("v:b1")
```

# Update `{"title":"c"}`

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:c1
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
REMOVE: #out::text("v:b1")
INSERT: #out::text("v:c1")
```
