# Render `{"show":false}`
```html
<button>
  1
</button>
```

# Update `{"show":true}`
```html
<div>
  <span>
    1
  </span>
</div>
<button>
  1
</button>
```
## Change
```
INSERT: div
UPDATE: div > span::text " " => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    2
  </span>
</div>
<button>
  2
</button>
```
## Change
```
UPDATE: div > span::text "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true}`

# Update `{"show":false}`
```html
<button>
  2
</button>
```
## Change
```
REMOVE: div
```

# Update `{"show":true}`
```html
<div>
  <span>
    2
  </span>
</div>
<button>
  2
</button>
```
## Change
```
INSERT: div
UPDATE: div > span::text " " => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    3
  </span>
</div>
<button>
  3
</button>
```
## Change
```
UPDATE: div > span::text "2" => "3"
UPDATE: button::text "2" => "3"
```
