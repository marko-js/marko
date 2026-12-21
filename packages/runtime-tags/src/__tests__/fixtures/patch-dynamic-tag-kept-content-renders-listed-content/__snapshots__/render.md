# Render `{"framed":true,"note":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"framed":true,"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  <b>
    b
  </b>
</p>
<p>
  <b>
    b
  </b>
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1) > b::text " " => "b"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2) > b::text " " => "b"
```

# Update `{"framed":true,"note":"c"}`
```html
<button>
  toggle
</button>
<p>
  <b>
    c
  </b>
</p>
<p>
  <b>
    c
  </b>
</p>
```
## Change
```
UPDATE: p:nth-of-type(1) > b::text "b" => "c"
UPDATE: p:nth-of-type(2) > b::text "b" => "c"
```
