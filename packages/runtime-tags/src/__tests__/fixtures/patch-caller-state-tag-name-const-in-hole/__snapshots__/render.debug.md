# Render `{"n":1,"title":"a"}`
```html
<button
  class="inc"
>
  inc
</button>
<b>
  a
</b>
<p>
  B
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
<i>
  a
</i>
<p>
  I
</p>
```
## Change
```
REMOVE: b
INSERT: i
UPDATE: i::text " " => "a"
UPDATE: p::text "B" => "I"
```

# Update `{"n":4,"title":"b"}`
```html
<button
  class="inc"
>
  inc
</button>
<i>
  b
</i>
<p>
  I
</p>
```
## Change
```
UPDATE: i::text "a" => "b"
```
