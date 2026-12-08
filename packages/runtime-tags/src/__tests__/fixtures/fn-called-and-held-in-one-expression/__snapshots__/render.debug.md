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
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: #out::text("v:a")
```

# Update assertOutput
