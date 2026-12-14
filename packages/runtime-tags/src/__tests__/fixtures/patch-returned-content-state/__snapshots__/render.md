# Render `{"show":false}`

# Update `{"show":true}`
```html
<i />
<div>
  <button>
    1
  </button>
</div>
```
## Change
```
INSERT: i, div
```

# Update
```js
document.querySelector("button").click();
```
```html
<i />
<div>
  <button>
    2
  </button>
</div>
```
## Change
```
UPDATE: div > button::text "1" => "2"
```

# Update `{"show":true}`
