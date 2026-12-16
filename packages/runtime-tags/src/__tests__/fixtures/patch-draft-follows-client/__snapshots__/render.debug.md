# Render
```html
<button>
  change
</button>
<button>
  edit
</button>
<p>
  0
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  change
</button>
<button>
  edit
</button>
<p>
  1
</p>
```
## Change
```
UPDATE: p::text "0" => "1"
```

# Update
```js
document.querySelector("button + button").click();
```
```html
<button>
  change
</button>
<button>
  edit
</button>
<p>
  9
</p>
```
## Change
```
UPDATE: p::text "1" => "9"
```

# Update
```js
document.querySelector("button").click();
```
