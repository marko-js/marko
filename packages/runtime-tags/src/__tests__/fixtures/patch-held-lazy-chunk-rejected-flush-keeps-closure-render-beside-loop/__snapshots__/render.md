# Render `{"label":"a"}`
```html
<button>
  +
</button>
<div>
  <b>
    0
  </b>
  <i>
    a
  </i>
</div>
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"label":"b"}`

# Update
```html
<button>
  +
</button>
<div>
  <b>
    1
  </b>
  <i>
    a
  </i>
</div>
```
## Change
```
UPDATE: div > b::text "0" => "1"
```

# Update `{"label":"c"}`
```html
<button>
  +
</button>
<div>
  <b>
    1
  </b>
  <i>
    c
  </i>
</div>
```
## Change
```
UPDATE: div > i::text "a" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<div>
  <b>
    2
  </b>
  <i>
    c
  </i>
</div>
```
## Change
```
UPDATE: div > b::text "1" => "2"
```
