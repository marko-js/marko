# Render
```html
<button>
  +
</button>
<b>
  0
</b>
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
  +
</button>
<b>
  1
</b>
<p>
  1
</p>
```
## Change
```
UPDATE: b::text "0" => "1"
UPDATE: p::text "0" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<b>
  2
</b>
<p>
  2
</p>
```
## Change
```
UPDATE: b::text "1" => "2"
UPDATE: p::text "1" => "2"
```
