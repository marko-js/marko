# Render `{"title":"a"}`
```html
<output
  id="out"
>
  v:a0
</output>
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
  v:a1
</output>
<button
  class="call"
>
  call
</button>
```
## Change
```
UPDATE: #out::text "v:a0" => "v:a1"
```

# Update assertOutput
