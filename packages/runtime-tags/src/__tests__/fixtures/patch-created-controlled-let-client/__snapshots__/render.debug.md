# Render `{"show":false}`

# Update `{"show":true}`
```html
<button>
  1
</button>
<button>
  1
</button>
```
## Change
```
INSERT: button:nth-of-type(1), button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[0].click();
```
```html
<button>
  2
</button>
<button>
  1
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "2"
```

# Update
```js
document.querySelectorAll("button")[1].click();
```
```html
<button>
  2
</button>
<button>
  2
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "1" => "2"
```
