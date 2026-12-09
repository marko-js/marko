# Render `{"rows":[{"id":"x","items":[]},{"id":"y","items":[{"id":"b","label":"B1"}]}]}`
```html
<span>
  B1
</span>
<button>
  none
</button>
```

# Update `{"rows":[{"id":"x","items":[{"id":"a","label":"A2"}]},{"id":"y","items":[]}]}`
```html
<span>
  A2
</span>
<button>
  none
</button>
```
## Change
```
REMOVE: span
INSERT: span
UPDATE: span::text " " => "A2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  A2
</span>
<button>
  x:A2
</button>
```
## Change
```
UPDATE: button::text "none" => "x:A2"
```

# Update assertRead

# Update `{"rows":[{"id":"w","items":[{"id":"c","label":"C3"}]},{"id":"x","items":[{"id":"a","label":"A3"}]},{"id":"y","items":[{"id":"b","label":"B3"}]}]}`
```html
<span>
  C3
</span>
<span>
  A3
</span>
<span>
  B3
</span>
<button>
  x:A2
</button>
```
## Change
```
INSERT: span:nth-of-type(1)
UPDATE: span:nth-of-type(1)::text " " => "C3"
UPDATE: span:nth-of-type(2)::text "A2" => "A3"
INSERT: span:nth-of-type(3)
UPDATE: span:nth-of-type(3)::text " " => "B3"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  C3
</span>
<span>
  A3
</span>
<span>
  B3
</span>
<button>
  w:C3,x:A3,y:B3
</button>
```
## Change
```
UPDATE: button::text "x:A2" => "w:C3,x:A3,y:B3"
```

# Update assertRead
