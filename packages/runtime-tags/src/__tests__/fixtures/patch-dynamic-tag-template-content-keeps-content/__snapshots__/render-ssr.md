# Render `{"on":false,"note":"a"}`
```html
<p>
  none
</p>
```

# Update `{"on":true,"note":"b"}`
```html
<section>
  <button>
    close
  </button>
  <b>
    b
  </b>
</section>
```
## Change
```
REMOVE: p
INSERT: section
INSERT: section > button
INSERT: section > b
UPDATE: section > b::text " " => "b"
```

# Update `{"on":true,"note":"c"}`
```html
<section>
  <button>
    close
  </button>
  <b>
    c
  </b>
</section>
```
## Change
```
UPDATE: section > b::text "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <button>
    close
  </button>
</section>
```
## Change
```
REMOVE: section > b
```
