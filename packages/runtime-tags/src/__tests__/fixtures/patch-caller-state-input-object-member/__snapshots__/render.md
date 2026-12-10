# Render `{"n":1,"title":"a"}`
```html
<button
  class="inc"
>
  inc
</button>
<p>
  N1:a
</p>
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  inc
</button>
<p>
  N2:a
</p>
```
## Change
```
UPDATE: p::text@0 "N1" => "N2"
```

# Update `{"n":4,"title":"b"}`
```html
<button
  class="inc"
>
  inc
</button>
<p>
  N2:b
</p>
```
## Change
```
UPDATE: p::text@3 "a" => "b"
```
