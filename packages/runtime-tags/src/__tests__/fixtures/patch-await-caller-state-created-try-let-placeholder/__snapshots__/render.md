# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<button
  class="m"
>
  a
</button>
<span>
  a
</span>
```
## Change
```
INSERT: .m, span
UPDATE: .m::text " " => "a"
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
  a!
</button>
<span>
  a
</span>
```
## Change
```
UPDATE: .m::text "a" => "a!"
```
