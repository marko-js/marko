# Render `{"n":1,"title":"a"}`
```html
<button
  class="inc"
>
  inc
</button>
<p>
  1.0:a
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
  2.0:a
</p>
```
## Change
```
UPDATE: p::text@0 "1.0" => "2.0"
```

# Update `{"n":4,"title":"b"}`
```html
<button
  class="inc"
>
  inc
</button>
<p>
  2.0:b
</p>
```
## Change
```
UPDATE: p::text@4 "a" => "b"
```
