# Render `{"$global":{"flag":true,"user":{"name":"a"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<b>
  shown
</b>
<p>
  on
</p>
```

# Update `{"$global":{"flag":false,"user":{"name":"b"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<p>
  off
</p>
```
## Change
```
REMOVE: b
UPDATE: p::text "on" => "off"
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"$global":{"flag":true,"user":{"name":"c"},"serializedGlobals":["flag","user"]}}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  shown
</b>
<p>
  on
</p>
```
## Change
```
INSERT: b
UPDATE: p::text "off" => "on"
```

# Update `{"$global":{"flag":false,"user":{"name":"d"},"serializedGlobals":["flag","user"]}}`
```html
<button>
  toggle
</button>
<p>
  off
</p>
```
## Change
```
REMOVE: b
UPDATE: p::text "on" => "off"
```
