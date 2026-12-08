# Render `{"p":{"value":"a"}}`
```html
<button>
  toggle
</button>
loading
```

# Update
```html
<button>
  toggle
</button>
<b>
  a
</b>
```
## Change
```
REMOVE: ::text("loading")
INSERT: b
INSERT: b::text("a")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  a
</div>
```
## Change
```
REMOVE: b
INSERT: div
INSERT: div::text("a")
UPDATE: div::text " " => "a"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  a
</b>
```
## Change
```
REMOVE: div
INSERT: b
UPDATE: b::text " " => "a"
```
