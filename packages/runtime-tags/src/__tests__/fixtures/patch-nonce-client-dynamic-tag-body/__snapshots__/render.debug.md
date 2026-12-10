# Render `{"show":false,"label":"l0","$global":{"cspNonce":"doc"}}`

# Update `{"show":true,"label":"l1","$global":{"cspNonce":"SECRET_patch1"}}`
```html
<button>
  swap
</button>
<div>
  <p>
    l1
  </p>
</div>
```
## Change
```
INSERT: button, div
UPDATE: div > p::text " " => "l1"
```

# Update clientNonce

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  swap
</button>
<section>
  <p>
    l1
  </p>
</section>
```
## Change
```
REMOVE: div
INSERT: section
UPDATE: section > p::text " " => "l1"
```

# Update clientNonce

# Update `{"show":true,"label":"l2","$global":{"cspNonce":"SECRET_patch2"}}`
```html
<button>
  swap
</button>
<section>
  <p>
    l2
  </p>
</section>
```
## Change
```
UPDATE: section > p::text "l1" => "l2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  swap
</button>
<div>
  <p>
    l2
  </p>
</div>
```
## Change
```
REMOVE: section
INSERT: div
UPDATE: div > p::text " " => "l2"
```

# Update clientNonce
