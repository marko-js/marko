# Render `{"$global":{"x":1,"serializedGlobals":["x"]}}`
```html
<i />
<button>
  toggle
</button>
<em>
  1
</em>
```

# Update
```js
document.querySelector("button").click();
```
```html
<i />
<button>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update `{"$global":{"x":2,"serializedGlobals":["x"]}}`

# Update
```js
document.querySelector("button").click();
```
```html
<i />
<button>
  toggle
</button>
<em>
  2
</em>
```
## Change
```
INSERT: em
```

# Update `{"$global":{"x":3,"serializedGlobals":["x"]}}`
```html
<i />
<button>
  toggle
</button>
<em>
  3
</em>
```
## Change
```
UPDATE: em::text "2" => "3"
```
