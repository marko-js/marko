# Render `{"show":false,"flag":true,"promise":{}}`

# Update `{"show":true,"flag":true,"promise":{}}`
```html
<button
  class="m"
>
  a
</button>
```
## Change
```
INSERT: .m
UPDATE: .m::text " " => "a"
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<button
  class="m"
>
  a!
</button>
```
## Change
```
UPDATE: .m::text "a" => "a!"
```
