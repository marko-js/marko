# Render `{"promise":{}}`
```html
<button>
  drop
</button>
<div>
  <em>
    1:a
  </em>
</div>
<div>
  <em>
    2:a
  </em>
</div>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  drop
</button>
<div>
  <em>
    2:a
  </em>
</div>
```
## Change
```
REMOVE: div
```

# Update assertOneRow

# Update `{"promise":{"value":"b"}}`
```html
<button>
  drop
</button>
<div>
  <em>
    2:b
  </em>
</div>
```
## Change
```
REMOVE: div > em
INSERT: div > em
```

# Update assertOneRow
