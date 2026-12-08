# Render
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
  class="inc"
>
  inc
</button>
```

# Update
```js
document.querySelector(".inc").click();
```

# Update
```js
document.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:1
</output>
<button
  class="call"
>
  call
</button>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
INSERT: #out::text("v:1")
```

# Update assertOutput
