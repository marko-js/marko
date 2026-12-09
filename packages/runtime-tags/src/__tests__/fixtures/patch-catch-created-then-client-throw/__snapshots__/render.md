# Render `{"items":[{"id":"a"},{"id":"b"}]}`
```html
<button>
  a
</button>
<button>
  b
</button>
```

# Update `{"items":[{"id":"a","fail":true},{"id":"b"}]}`
```html
<b>
  boom
</b>
<button>
  b
</button>
```
## Change
```
REMOVE: button
INSERT: b
```

# Update
```js
container.querySelector("button").click();
```
```html
<b>
  boom
</b>
<b>
  boom
</b>
```
## Change
```
REMOVE: button
INSERT: b:nth-of-type(2)
```
