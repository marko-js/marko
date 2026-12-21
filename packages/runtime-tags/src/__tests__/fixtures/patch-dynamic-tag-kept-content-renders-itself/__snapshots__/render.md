# Render `{"note":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<i>
  b
</i>
<i>
  b
</i>
```
## Change
```
INSERT: i:nth-of-type(1)
UPDATE: i:nth-of-type(1)::text " " => "b"
INSERT: i:nth-of-type(2)
UPDATE: i:nth-of-type(2)::text " " => "b"
```

# Update `{"note":"c"}`
```html
<button>
  toggle
</button>
<i>
  c
</i>
<i>
  c
</i>
```
## Change
```
UPDATE: i:nth-of-type(1)::text "b" => "c"
UPDATE: i:nth-of-type(2)::text "b" => "c"
```
