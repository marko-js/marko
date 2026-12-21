# Render `{"$global":{"name":"Ada","serializedGlobals":{"name":true}}}`
```html
<button>
  Toggle
</button>
<p>
  Ada
</p>
```

# Update `{"$global":{"name":"Bea","serializedGlobals":{"name":true}}}`
```html
<button>
  Toggle
</button>
<p>
  Bea
</p>
```
## Change
```
UPDATE: p::text "Ada" => "Bea"
```

# Update `{"$global":{"name":"","serializedGlobals":{"name":true}}}`
```html
<button>
  Toggle
</button>
<p>
  Guest
</p>
```
## Change
```
UPDATE: p::text "Bea" => "Guest"
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  Toggle
</button>
```
## Change
```
REMOVE: p
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  Toggle
</button>
<p>
  Guest
</p>
```
## Change
```
INSERT: p
```
