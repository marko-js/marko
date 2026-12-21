# Render `{"show":false}`

# Update `{"show":true}`
```html
<button>
  set
</button>
<span>
  12
</span>
<span>
  23
</span>
```
## Change
```
INSERT: button
INSERT: span:nth-of-type(1)
UPDATE: span:nth-of-type(1)::text " " => "12"
INSERT: span:nth-of-type(2)
UPDATE: span:nth-of-type(2)::text " " => "23"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  set
</button>
<span>
  16
</span>
<span>
  27
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text "12" => "16"
UPDATE: span:nth-of-type(2)::text "23" => "27"
```

# Update `{"show":true}`
