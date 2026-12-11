# Render `{"show":false,"promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
<button
  class="drop"
>
  drop
</button>
<output
  id="out"
/>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<button
  class="drop"
>
  drop
</button>
<output
  id="out"
/>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"promise":{}}`

# Update
```js
document.querySelector("button.drop").click();
```

# Update
```js
document.querySelector("button.settle").click();
```

# Update nothingMounted
