# Render `{"rows":[1],"cols":[1,2]}`
```html
<div>
  <i
    data-c="0"
    data-r="0"
  />
  <i
    data-c="0"
    data-r="1"
  />
</div>
<div>
  <i
    data-c="0"
    data-r="0"
  />
  <i
    data-c="1"
    data-r="0"
  />
</div>
```

# Update `{"rows":[1,2],"cols":[2]}`
```html
<div>
  <i
    data-c="0"
    data-r="0"
  />
  <i
    data-c="0"
    data-r="1"
  />
</div>
<div>
  <i
    data-c="0"
    data-r="0"
  />
  <i
    data-c="0"
    data-r="1"
  />
</div>
```
## Change
```
REMOVE: div:nth-of-type(2) > i
INSERT: div:nth-of-type(2) > i:nth-of-type(2)
UPDATE: div:nth-of-type(2) > i:nth-of-type(2)[data-c] null => "0"
UPDATE: div:nth-of-type(2) > i:nth-of-type(2)[data-r] null => "1"
```
