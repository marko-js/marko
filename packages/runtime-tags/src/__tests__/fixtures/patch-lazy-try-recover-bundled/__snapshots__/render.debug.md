# Render `{"show":false}`

# Update `{"show":true,"fail":true,"x":"first"}`
```html
<button>
  toggle
</button>
<div>
  <b>
    boom first
  </b>
</div>
```
## Change
```
INSERT: button, div
```

# Update
```js
assert.equal(doc.querySelector("b")?.textContent, "boom first");
```

# Update `{"show":true,"fail":false,"x":"second"}`
```html
<button>
  toggle
</button>
<div>
  <p>
    second
  </p>
</div>
```
## Change
```
REMOVE: div > b
INSERT: div > p
UPDATE: div > p::text " " => "second"
```

# Update
```js
assert.equal(doc.querySelector("p")?.textContent, "second");
```
