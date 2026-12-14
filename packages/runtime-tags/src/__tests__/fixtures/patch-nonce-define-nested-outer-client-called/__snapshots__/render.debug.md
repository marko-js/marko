# Render `{"label":"l0","$global":{"cspNonce":"doc"}}`
```html
<button>
  toggle
</button>
<span>
  l0
</span>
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
  l0
</p>
<span>
  l0
</span>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "l0"
```

# Update clientNonce

# Update `{"label":"l1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<button>
  toggle
</button>
<p>
  l1
</p>
<span>
  l1
</span>
```
## Change
```
UPDATE: p::text "l0" => "l1"
UPDATE: span::text "l0" => "l1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  l1
</span>
```
## Change
```
REMOVE: p
```

# Update `{"label":"l2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<button>
  toggle
</button>
<span>
  l2
</span>
```
## Change
```
UPDATE: span::text "l1" => "l2"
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
<span>
  l2
</span>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "l2"
```

# Update clientNonce
