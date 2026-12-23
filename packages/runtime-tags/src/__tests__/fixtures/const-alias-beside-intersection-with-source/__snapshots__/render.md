# Render
```html
<button>
  +
</button>
<b>
  2
</b>
<p>
  2 for 1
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
  4
</b>
<p>
  4 for 2
</p>
```
## Change
```
UPDATE: b::text "2" => "4"
UPDATE: p::text "2 for 1" => "4 for 2"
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
  6
</b>
<p>
  6 for 3
</p>
```
## Change
```
UPDATE: b::text "4" => "6"
UPDATE: p::text "4 for 2" => "6 for 3"
```
