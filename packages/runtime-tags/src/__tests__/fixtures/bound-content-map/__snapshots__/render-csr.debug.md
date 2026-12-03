# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button>
  copy
</button>
<section>
  <em>
    b
  </em>
</section>
<small>
  true
</small>
```
## Change
```
INSERT: button, section, small
INSERT: section > em
UPDATE: section > em::text " " => "b"
UPDATE: small::text " " => "true"
```

# Update
```js
d.querySelector("button").click();
```

# Update `{"show":true,"label":"c"}`
```html
<button>
  copy
</button>
<section>
  <em>
    c
  </em>
</section>
<small>
  true
</small>
```
## Change
```
UPDATE: section > em::text "b" => "c"
```
