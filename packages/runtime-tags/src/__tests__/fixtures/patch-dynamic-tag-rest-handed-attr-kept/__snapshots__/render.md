# Render `{"note":"a"}`
```html
<button
  title="t"
>
  toggle
</button>
```

# Update `{"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button
  title="t"
>
  toggle
</button>
<b>
  b
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"note":"c"}`
```html
<button
  title="t"
>
  toggle
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```
