# Render `{"a":"x","b":"1"}`
```html
<button>
  toggle
</button>
<p>
  x1
</p>
```

# Update
```js
document.querySelector(selector).click();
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
document.querySelector(selector).click();
```
```html
<button>
  toggle
</button>
<p>
  x1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "x1"
```
