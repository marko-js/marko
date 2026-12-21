# Render `{"items":[]}`

# Update `{"items":["a","b"]}`
```html
<button>
  a
</button>
<button>
  b
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
UPDATE: button:nth-of-type(1)::text " " => "a"
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  boom a
</b>
```
## Change
```
REMOVE: button
REMOVE: button
INSERT: b
```
