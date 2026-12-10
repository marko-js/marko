# Render `{"label":"a"}`
```html
<button>
  +
</button>
<div>
  <b>
    0
  </b>
  <i>
    a
  </i>
</div>
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"label":"b"}`

# Update
```js
await wait();
```
## Error
```
count is 1
```

# Update appliesThePatch

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<div>
  <b>
    2
  </b>
  <i>
    b
  </i>
</div>
```
## Change
```
UPDATE: div > b::text "0" => "2"
```
