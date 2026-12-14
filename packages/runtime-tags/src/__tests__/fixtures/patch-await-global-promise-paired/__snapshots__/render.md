# Render `{"n":1,"$global":{"n":1,"serializedGlobals":["n"]}}`
```html
<button>
  set
</button>
```

# Update
```html
<button>
  set
</button>
<span>
  3
</span>
```
## Change
```
INSERT: span
INSERT: span::text("3")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  set
</button>
<span>
  7
</span>
```
## Change
```
UPDATE: span::text "3" => "7"
```

# Update `{"n":1,"$global":{"n":2,"serializedGlobals":["n"]}}`
```html
<button>
  set
</button>
<span>
  8
</span>
```
## Change
```
UPDATE: span::text "7" => "8"
```
