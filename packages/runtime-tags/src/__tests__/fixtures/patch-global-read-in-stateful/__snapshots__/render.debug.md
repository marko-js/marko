# Render `{"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  acme
</em>
```

# Update `{"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
```html
<button>
  t
</button>
<em>
  bmce
</em>
```
## Change
```
UPDATE: em::text "acme" => "bmce"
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
  bmce
</em>
```
## Change
```
INSERT: em
```
