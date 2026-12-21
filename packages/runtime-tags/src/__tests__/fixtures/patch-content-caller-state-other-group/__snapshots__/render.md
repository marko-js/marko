# Render
```html
<div />
```

# Update `{"error":"a"}`
```html
<div>
  <span>
    a0
  </span>
  <button>
    +
  </button>
</div>
```
## Change
```
INSERT: div > span, div > button
UPDATE: div > span::text " " => "a0"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    a1
  </span>
  <button>
    +
  </button>
</div>
```
## Change
```
UPDATE: div > span::text "a0" => "a1"
```

# Update `{}`
```html
<div />
```
## Change
```
REMOVE: div > :is(span, button)
```

# Update `{"error":"b"}`
```html
<div>
  <span>
    b1
  </span>
  <button>
    +
  </button>
</div>
```
## Change
```
INSERT: div > span, div > button
UPDATE: div > span::text " " => "b1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <span>
    b2
  </span>
  <button>
    +
  </button>
</div>
```
## Change
```
UPDATE: div > span::text "b1" => "b2"
```
