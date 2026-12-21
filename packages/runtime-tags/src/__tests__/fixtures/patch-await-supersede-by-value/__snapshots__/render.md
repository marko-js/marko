# Render `{"show":false,"promise":{}}`
```html
<button
  class="open"
>
  wait
</button>
<button
  class="replace"
>
  replace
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

# Update `{"show":true,"promise":{"value":0}}`

# Update
```js
document.querySelector("button.replace").click();
```
```html
<button
  class="open"
>
  wait
</button>
<button
  class="replace"
>
  replace
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  111
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "111"
```

# Update
```js
document.querySelector("button.settle").click();
```
