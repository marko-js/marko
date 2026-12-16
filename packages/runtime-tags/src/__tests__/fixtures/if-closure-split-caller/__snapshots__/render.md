# Render
```html
<button
  class="show"
>
  show
</button>
```

# Update
```js
document.querySelector(".show").click();
```
```html
<button
  class="show"
>
  show
</button>
<button>
  toggle
</button>
<span>
  kept!
</span>
```
## Change
```
INSERT: button:nth-of-type(2), span
UPDATE: span::text@0 "" => "kept"
UPDATE: span::text@4 "" => "!"
```
