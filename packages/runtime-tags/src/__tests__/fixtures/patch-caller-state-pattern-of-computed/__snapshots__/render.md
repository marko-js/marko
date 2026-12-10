# Render `{"n":1,"title":"a"}`
```html
<button
  class="inc"
>
  inc
</button>
<b>
  N1
</b>
<p>
  a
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
<b>
  N3
</b>
<p>
  a
</p>
```
## Change
```
UPDATE: b::text "N1" => "N3"
```

# Update `{"n":4,"title":"b"}`
```html
<button
  class="inc"
>
  inc
</button>
<b>
  N3
</b>
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```
