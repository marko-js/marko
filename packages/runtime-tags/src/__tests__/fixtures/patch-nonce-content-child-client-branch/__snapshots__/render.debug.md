# Render `{"show":false,"label":"l0","$global":{"cspNonce":"doc"}}`

# Update `{"show":true,"label":"l1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<button>
  toggle
</button>
```
## Change
```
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
<p>
  l1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "l1"
```

# Update clientNonce

# Update `{"show":true,"label":"l2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<button>
  toggle
</button>
<p>
  l2
</p>
```
## Change
```
UPDATE: p::text "l1" => "l2"
```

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
REMOVE: p
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  l2
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "l2"
```

# Update clientNonce
