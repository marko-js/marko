# Render `{"show":false,"a":"A","o":{"value":{"k":"k","v":true}}}`
```html
<section />
```

# Update `{"show":true,"a":"A","o":{"value":{"k":"k","v":true}}}`
```html
<section>
  <b>
    kA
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
    xA
  </b>
  <button>
    flip
  </button>
</section>
```
## Change
```
UPDATE: section > b::text "kA" => "xA"
```
