# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<output />
<button
  class="m"
>
   
</button>
```
## Change
```
INSERT: output, .m
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<output>
  1 undefined!
</output>
<button
  class="m"
>
  undefined!
</button>
```
## Change
```
INSERT: output::text("1 undefined!")
UPDATE: .m::text " " => "undefined!"
```
