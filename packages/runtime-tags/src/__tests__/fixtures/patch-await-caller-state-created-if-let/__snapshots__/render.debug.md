# Render `{"show":false,"flag":true,"promise":{}}`

# Update `{"show":true,"flag":true,"promise":{}}`
```html
<button
  class="m"
>
   
</button>
```
## Change
```
INSERT: .m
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
```
## Change
```
UPDATE: .m::text " " => "undefined!"
```
