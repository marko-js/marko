# Render `{"card":false,"label":"a","tags":["x"]}`
```html
<button>
  0
</button>
<span
  label="x"
>
  <em>
    a 0
  </em>
</span>
```

# Update `{"card":false,"label":"b","tags":["x"]}`
```html
<button>
  0
</button>
<span
  label="x"
>
  <em>
    b 0
  </em>
</span>
```
## Change
```
UPDATE: span > em::text@0 "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<span
  label="x"
>
  <em>
    b 1
  </em>
</span>
```
## Change
```
UPDATE: button::text "0" => "1"
UPDATE: span > em::text@2 "0" => "1"
```

# Update `{"card":false,"label":"c","tags":["x"]}`
```html
<button>
  1
</button>
<span
  label="x"
>
  <em>
    c 1
  </em>
</span>
```
## Change
```
UPDATE: span > em::text@0 "b" => "c"
```

# Update `{"card":false,"label":"c","tags":["y","x"]}`
```html
<button>
  1
</button>
<span
  label="y"
>
  <em>
    c 1
  </em>
</span>
<span
  label="x"
>
  <em>
    c 1
  </em>
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)[label] "x" => "y"
INSERT: span:nth-of-type(2)
UPDATE: span:nth-of-type(2)[label] null => "x"
INSERT: span:nth-of-type(2) > em
UPDATE: span:nth-of-type(2) > em::text@0 "" => "c"
UPDATE: span:nth-of-type(2) > em::text@2 "" => "1"
```
