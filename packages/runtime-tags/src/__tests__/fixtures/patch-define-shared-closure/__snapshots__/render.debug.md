# Render `{"show":false}`
```html
<button>
  +
</button>
<b>
  -
</b>
<button>
  +
</button>
<i>
  -
</i>
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```

# Update `{"show":true}`
```html
<button>
  +
</button>
<b>
  1
</b>
<button>
  +
</button>
<i>
  11
</i>
```
## Change
```
UPDATE: b::text "-" => "1"
UPDATE: i::text "-" => "11"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  +
</button>
<b>
  2
</b>
<button>
  +
</button>
<i>
  12
</i>
```
## Change
```
UPDATE: b::text "1" => "2"
UPDATE: i::text "11" => "12"
```

# Update `{"show":false}`
```html
<button>
  +
</button>
<b>
  -
</b>
<button>
  +
</button>
<i>
  -
</i>
```
## Change
```
UPDATE: b::text "2" => "-"
UPDATE: i::text "12" => "-"
```
