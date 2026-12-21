# Render `{"labels":["a","b"]}`
```html
<button>
  toggle
</button>
<em>
  a
</em>
<em>
  b
</em>
```

# Update `{"labels":["c","d","e"]}`
```html
<button>
  toggle
</button>
<em>
  c
</em>
<em>
  d
</em>
<em>
  e
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "a" => "c"
UPDATE: em:nth-of-type(2)::text "b" => "d"
INSERT: em:nth-of-type(3)
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: em
REMOVE: em
REMOVE: em
```

# Update `{"labels":["f"]}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<em>
  f
</em>
```
## Change
```
INSERT: em
```
