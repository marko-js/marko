# Render
```html
<b>
  0
</b>
<b>
  0
</b>
```

# Update
```html
<b>
  1
</b>
<b>
  1
</b>
```
## Change
```
UPDATE: b:nth-of-type(1)::text "0" => "1"
UPDATE: b:nth-of-type(2)::text "0" => "1"
```

# Update
```html
<b>
  1
</b>
late
<b>
  1
</b>
```
## Change
```
INSERT: ::text("late")
```

# Update
```js
assert.equal(d.querySelectorAll("b")[1].textContent, "1");
```
