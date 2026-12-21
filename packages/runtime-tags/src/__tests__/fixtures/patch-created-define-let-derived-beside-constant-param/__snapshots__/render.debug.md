# Render `{"show":false,"o":"o"}`

# Update `{"show":true,"o":"o"}`
```html
<i>
  o!A
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: i, button
UPDATE: i::text " " => "o!A"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  K!A
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: i::text "o!A" => "K!A"
```

# Update `{"show":true,"o":"p"}`

# Update `{"show":false,"o":"p"}`
## Change
```
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"o":"q"}`
```html
<i>
  q!A
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: i, button
UPDATE: i::text " " => "q!A"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  K!A
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: i::text "q!A" => "K!A"
```
