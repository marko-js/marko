# Render `{"show":false,"tag":"section","promise":{}}`

# Update `{"show":true,"tag":"section","promise":{}}`
```html
<section>
  <button
    class="m"
  >
     
  </button>
</section>
```
## Change
```
INSERT: section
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
    undefined!
  </button>
</section>
```
## Change
```
UPDATE: .m::text " " => "undefined!"
```
