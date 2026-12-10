# Render `{"show":false,"o":"o","b":"b","f":true}`

# Update `{"show":true,"o":"o","b":"b","f":true}`
```html
<b>
  o!ob
</b>
<i>
  o!A
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "o!ob"
UPDATE: i::text " " => "o!A"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  K!Kb
</b>
<i>
  K!A
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "o!ob" => "K!Kb"
UPDATE: i::text "o!A" => "K!A"
```

# Update `{"show":true,"o":"p","b":"b","f":true}`

# Update `{"show":false,"o":"p","b":"b","f":true}`
## Change
```
REMOVE: b
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"o":"q","b":"b","f":true}`
```html
<b>
  q!qb
</b>
<i>
  q!A
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "q!qb"
UPDATE: i::text " " => "q!A"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  K!Kb
</b>
<i>
  K!A
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "q!qb" => "K!Kb"
UPDATE: i::text "q!A" => "K!A"
```
