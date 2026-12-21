# Render
```html
<button>
  more
</button>
<p>
  plain
</p>
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```

# Update `{"keep":true}`
```html
<button>
  more
</button>
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
INSERT: button:nth-of-type(2)
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  more
</button>
<button>
  toggle
</button>
<b>
  3
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "3"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  more
</button>
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
```
