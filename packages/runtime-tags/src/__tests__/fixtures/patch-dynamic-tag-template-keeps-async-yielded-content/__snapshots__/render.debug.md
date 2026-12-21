# Render
```html
<p>
  plain
</p>
```

# Update `{"keep":true,"yielded":"yielded","later":"later"}`
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  yielded
</b>
<b>
  later
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "yielded"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "later"
```
