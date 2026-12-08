# Render `{"title":"a"}`
```html
<output
  id="out"
/>
<span
  data-n="2"
/>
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
<span
  data-n="2"
/>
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
