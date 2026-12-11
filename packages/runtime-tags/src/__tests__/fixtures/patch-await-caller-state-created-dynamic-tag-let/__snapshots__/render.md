# Render `{"show":false,"tag":"section","promise":{}}`

# Update `{"show":true,"tag":"section","promise":{}}`
```html
<section>
  <button
    class="m"
  >
    a
  </button>
</section>
```
## Change
```
INSERT: section
UPDATE: .m::text " " => "a"
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<section>
  <button
    class="m"
  >
    a!
  </button>
</section>
```
## Change
```
UPDATE: .m::text "a" => "a!"
```
