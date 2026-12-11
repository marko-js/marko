# Render `{"fail":false,"label":"a","promise":{}}`
```html
<p>
  a
</p>
```

# Update `{"fail":true,"label":"L","promise":{}}`
```html
<button
  class="inc"
>
  L:a
</button>
```
## Change
```
REMOVE: p
INSERT: .inc
UPDATE: .inc::text@0 "" => "L"
UPDATE: .inc::text@2 "" => "a"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  L!:a
</button>
```
## Change
```
UPDATE: .inc::text@0 "L" => "L!"
```
