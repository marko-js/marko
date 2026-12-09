# Render `{"rows":[{"id":"x","items":[{"id":"a","label":"A1"}]}]}`
```html
<div>
  <span>
    A1
  </span>
</div>
<button>
  none
</button>
```

# Update `{"rows":[{"id":"w","items":[{"id":"c","label":"C2"}]},{"id":"x","items":[{"id":"a","label":"A2"}]}]}`
```html
<div>
  <span>
    C2
  </span>
</div>
<div>
  <span>
    A2
  </span>
</div>
<button>
  none
</button>
```
## Change
```
INSERT: div:nth-of-type(1)
INSERT: div:nth-of-type(1) > span
UPDATE: div:nth-of-type(1) > span::text " " => "C2"
UPDATE: div:nth-of-type(2) > span::text "A1" => "A2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    C2
  </span>
</div>
<div>
  <span>
    A2
  </span>
</div>
<button>
  w:C2,x:A2
</button>
```
## Change
```
UPDATE: button::text "none" => "w:C2,x:A2"
```

# Update assertRead

# Update `{"rows":[{"id":"v","items":[{"id":"d","label":"D3"}]},{"id":"w","items":[{"id":"c","label":"C3"}]}]}`
```html
<div>
  <span>
    D3
  </span>
</div>
<div>
  <span>
    C3
  </span>
</div>
<button>
  w:C2,x:A2
</button>
```
## Change
```
REMOVE: div
INSERT: div:nth-of-type(1)
INSERT: div:nth-of-type(1) > span
UPDATE: div:nth-of-type(1) > span::text " " => "D3"
UPDATE: div:nth-of-type(2) > span::text "C2" => "C3"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    D3
  </span>
</div>
<div>
  <span>
    C3
  </span>
</div>
<button>
  v:D3,w:C3
</button>
```
## Change
```
UPDATE: button::text "w:C2,x:A2" => "v:D3,w:C3"
```

# Update assertRead
