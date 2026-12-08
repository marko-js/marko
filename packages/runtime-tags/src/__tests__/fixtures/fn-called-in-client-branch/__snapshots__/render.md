# Render `{"title":"a"}`
```html
<button
  class="call"
>
  call
</button>
```

# Update
```js
document.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:a
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: #out
UPDATE: #out::text " " => "v:a"
```

# Update assertOutput
