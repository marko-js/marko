# Render `{"show":false,"items":["a","b"],"promise":{}}`

# Update `{"show":true,"items":["a","b"],"promise":{}}`
```html
<button
  class="m"
>
   
</button>
<button
  class="m"
>
   
</button>
```
## Change
```
INSERT: button:nth-of-type(1), button:nth-of-type(2)
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<button
  class="m"
>
  undefined!
</button>
<button
  class="m"
>
   
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text " " => "undefined!"
```
