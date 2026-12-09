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

# Update `{"promise":{"value":"b"}}`
```html
<button>
  drop
</button>
<i>
  loading
</i>
```
## Change
```
REMOVE: div
REMOVE: div
INSERT: i
```

# Update
```js
document.querySelector("button").click();
```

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
REMOVE: i
INSERT: div
```
