# Render `{"rows":[{"id":"x"}]}`
```html
<div />
<button>
  none
</button>
```

# Update `{"rows":[{"id":"w"},{"id":"x"}]}`
```html
<div />
<div />
<button>
  none
</button>
```
## Change
```
INSERT: div:nth-of-type(1)
```

# Update
```js
document.querySelector("button").click();
```
```html
<div />
<div />
<button>
  w,x
</button>
```
## Change
```
UPDATE: button::text "none" => "w,x"
```

# Update assertRead
