# Render
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
<div
  class="lazy-modal"
>
  Lazy 1
</div>
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
<div
  class="lazy-modal"
>
  Lazy 2
</div>
```
## Change
```
UPDATE: body[data-n] "1" => "2"
UPDATE: .lazy-modal::text@5 "1" => "2"
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: body[class] "lazy-open" => ""
UPDATE: body[data-n] "2" => null
REMOVE: div
```
