# Render
```html
<div
  id="embed-root"
>
  <p>
    Embed content
  </p>
</div>
<div
  class="embed-modal"
>
  Modal
</div>
```

# Update
```js
document.getElementById("embed-root").remove();
```
## Change
```
UPDATE: body[class] "embed-open" => ""
UPDATE: body[data-embed] "1" => null
UPDATE: body[style] "--embed: 1;" => ""
REMOVE: #embed-root
REMOVE: div
```

# Update
```js
assert.equal(document.body.style.getPropertyValue("--embed"), "");
```
