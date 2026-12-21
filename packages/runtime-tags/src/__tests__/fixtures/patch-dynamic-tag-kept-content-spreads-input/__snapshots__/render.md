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
<div>
  <b>
    b
  </b>
</div>
```
## Change
```
INSERT: div
INSERT: div > b
UPDATE: div > b::text " " => "b"
```

# Update `{"note":"c"}`
```html
<button>
  toggle
</button>
<div>
  <b>
    c
  </b>
</div>
```
## Change
```
UPDATE: div > b::text "b" => "c"
```
