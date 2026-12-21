# Render `{"title":"first","value":"one","other":"A"}`
```html
<div
  data-x="one"
  title="first"
/>
<span
  title="A"
/>
```

# Update `{"title":"next","value":"two","other":"B"}`
```html
<div
  data-x="two"
  title="next"
/>
<span
  title="B"
/>
```
## Change
```
UPDATE: div[data-x] "one" => "two"
UPDATE: div[title] "first" => "next"
UPDATE: span[title] "A" => "B"
```

# Update
```html
<div />
<span />
```
## Change
```
UPDATE: div[data-x] "two" => null
UPDATE: div[title] "next" => null
UPDATE: span[title] "B" => null
```
