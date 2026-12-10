# Render `{"show":false,"a":"A","o":{"k":"k","v":true}}`
```html
<u>
  A
</u>
```

# Update
```js
globalThis.__ALIAS_PICK_BRANCH_MOVED__ = true;
```

# Update `{"show":true,"a":"A","o":{"k":"k","v":true}}`

## Patch rejected (navigate)

# Update
```js
globalThis.__ALIAS_PICK_BRANCH_MOVED__ = false;
```

# Update `{"show":true,"a":"A","o":{"k":"k","v":true}}`
```html
<u>
  A
</u>
<b>
  kA
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "kA"
```

# Update assertPicked

# Update
```js
document.querySelector("button").click();
```
```html
<u>
  A
</u>
<b>
  xA
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "kA" => "xA"
```

# Update assertPicked

# Update `{"show":true,"a":"B","o":{"k":"j","v":true}}`
```html
<u>
  B
</u>
<b>
  xB
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: u::text "A" => "B"
UPDATE: b::text "xA" => "xB"
```

# Update assertPicked
