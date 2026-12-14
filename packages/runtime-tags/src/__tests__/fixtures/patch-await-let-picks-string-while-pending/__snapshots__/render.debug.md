# Render `{"show":false,"start":{"value":true}}`
```html
<section />
```

# Update `{"show":true,"start":{"value":true}}`
```html
<section>
  <b>
    two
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
  <b>
    one
  </b>
  <button>
    flip
  </button>
</section>
```
## Change
```
UPDATE: section > b::text "two" => "one"
```
