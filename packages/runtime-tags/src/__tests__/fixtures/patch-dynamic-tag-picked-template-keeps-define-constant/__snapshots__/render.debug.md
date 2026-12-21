# Render `{"card":false}`
```html
<p>
  note
</p>
```

# Update `{"card":true}`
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
  KG
</b>
<b>
  LB
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "KG"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "LB"
```

# Update `{"card":true}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
REMOVE: b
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
  KG
</b>
<b>
  LB
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "KG"
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "LB"
```
