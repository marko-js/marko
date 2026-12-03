# Render `{"v":"a","w":"1"}`
```html
<button>
  toggle
</button>
<p>
  a! 1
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
  a! 1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "a!"
UPDATE: p::text@3 "" => "1"
```
