# Render `{"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  acme
</em>
<b>
  acme
</b>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  t
</button>
```
## Change
```
REMOVE: b
REMOVE: em
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  t
</button>
<em>
  acme
</em>
<b>
  acme
</b>
```
## Change
```
INSERT: em, b
```

# Update `{"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  bmce
</em>
<b>
  bmce
</b>
```
## Change
```
UPDATE: em::text "acme" => "bmce"
UPDATE: b::text "acme" => "bmce"
```
