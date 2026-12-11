# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<output>
  1 a
</output>
<button
  class="m"
>
  a
</button>
```
## Change
```
INSERT: output, .m
INSERT: output::text("1 a")
UPDATE: .m::text " " => "a"
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<output>
  2 a!
</output>
<button
  class="m"
>
  a!
</button>
```
## Change
```
REMOVE: output::text("1 a")
INSERT: output::text("2 a!")
UPDATE: .m::text "a" => "a!"
```
