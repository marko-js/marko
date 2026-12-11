# Render `{"items":["a"],"promise":{}}`
```html
<button
  class="m"
  data-item="a"
>
  a
</button>
```

# Update `{"items":["a","b"],"promise":{}}`
```html
<button
  class="m"
  data-item="a"
>
  a
</button>
<button
  class="m"
  data-item="b"
>
   
</button>
```
## Change
```
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelector('button.m[data-item="b"]').click();
```
```html
<button
  class="m"
  data-item="a"
>
  a
</button>
<button
  class="m"
  data-item="b"
>
  undefined!
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text " " => "undefined!"
```
