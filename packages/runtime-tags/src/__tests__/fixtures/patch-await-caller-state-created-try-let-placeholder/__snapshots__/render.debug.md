# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<button
  class="m"
>
   
</button>
<span>
  a
</span>
```
## Change
```
INSERT: .m, span
UPDATE: span::text " " => "a"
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
<span>
  a
</span>
```
## Change
```
UPDATE: .m::text " " => "undefined!"
```
