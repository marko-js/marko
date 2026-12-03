# Render `{"v":"a","w":"1"}`
```html
<button>
  toggle
</button>
<p>
  A 1
</p>
```

# Update
```js
d.querySelector("button").click();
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
d.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  A 1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@2 "" => "1"
```
