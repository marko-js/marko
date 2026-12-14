# Render `{"show":false,"label":"a"}`
```html
<button>
  switch
</button>
```

# Update
```js
d.querySelector("button")?.click();
```
```html
<button>
  switch
</button>
<b>
  other
</b>
<b>
  other
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
```

# Update `{"show":true,"label":"b"}`

# Update check
