# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<button
  class="m"
>
  a!:a
</button>
```
## Change
```
INSERT: .m
UPDATE: .m::text@0 "" => "a!"
UPDATE: .m::text@3 "" => "a"
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<button
  class="m"
>
  a!!:a?
</button>
```
## Change
```
UPDATE: .m::text@0 "a!" => "a!!"
UPDATE: .m::text@4 "a" => "a?"
```
