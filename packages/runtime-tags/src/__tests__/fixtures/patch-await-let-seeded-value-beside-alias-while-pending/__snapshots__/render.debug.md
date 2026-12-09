# Render `{"show":false,"start":{"value":true}}`
```html
<section />
```

# Update `{"show":true,"start":{"value":true}}`
```html
<section>
  <i>
    X
  </i>
  <b>
    Xtrue
  </b>
  <button>
    flip
  </button>
</section>
```
## Change
```
INSERT: em
REMOVE: em
REMOVE: section
INSERT: section
```

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <i>
    x
  </i>
  <b>
    xfalse
  </b>
  <button>
    flip
  </button>
</section>
```
## Change
```
UPDATE: section > i::text "X" => "x"
UPDATE: section > b::text "Xtrue" => "xfalse"
```
