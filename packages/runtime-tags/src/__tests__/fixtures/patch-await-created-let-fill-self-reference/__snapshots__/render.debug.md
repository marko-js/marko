# Render `{"show":false,"label":"a","promise":{}}`

# Update `{"show":true,"label":"b","promise":{}}`
```html
<p>
  blue|b|
</p>
<button
  class="log"
>
  log
</button>
```
## Change
```
INSERT: p, .log
```

# Update
```js
document.querySelector("button.log").click();
```
```html
<p>
  blue|b|blue true
</p>
<button
  class="log"
>
  log
</button>
```
## Change
```
UPDATE: p::text@7 "" => "blue true"
```
