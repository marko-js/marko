# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="open"
>
  wait
</button>
<button
  class="settle"
>
  settle
</button>
```

# Update
```js
document.querySelector("button.open").click();
```

# Update `{"show":true,"label":"b","promise":{"value":0}}`

# Update
```js
document.querySelector("button.settle").click();
```
```html
<button
  class="open"
>
  wait
</button>
<button
  class="settle"
>
  settle
</button>
<input
  aria-label="b"
/>
<p>
  42 b
</p>
```
## Change
```
INSERT: input, p
UPDATE: p::text " " => "42 b"
```
## Console
```
LOG "mounted, in the page:" true "b"
```
