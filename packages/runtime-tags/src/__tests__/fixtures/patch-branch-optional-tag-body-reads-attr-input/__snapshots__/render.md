# Render `{"show":true,"wrap":true,"a":"x","b":"1"}`
```html
<aside
  title="x1"
>
  <span>
    x
  </span>
</aside>
```

# Update `{"show":true,"wrap":true,"a":"y","b":"1"}`
```html
<aside
  title="y1"
>
  <span>
    y
  </span>
</aside>
```
## Change
```
UPDATE: aside[title] "x1" => "y1"
UPDATE: aside > span::text "x" => "y"
```

# Update `{"show":true,"wrap":false,"a":"y","b":"2"}`
```html
<span>
  y
</span>
```
## Change
```
REMOVE: aside
INSERT: span
UPDATE: span::text " " => "y"
```

# Update `{"show":true,"wrap":true,"a":"z","b":"3"}`
```html
<aside
  title="z3"
>
  <span>
    z
  </span>
</aside>
```
## Change
```
REMOVE: span
INSERT: aside
UPDATE: aside[title] null => "z3"
UPDATE: aside > span::text " " => "z"
```

# Update `{"show":false,"wrap":true,"a":"w","b":"3"}`
## Change
```
REMOVE: aside
```

# Update `{"show":true,"wrap":true,"a":"v","b":"4"}`
```html
<aside
  title="v4"
>
  <span>
    v
  </span>
</aside>
```
## Change
```
INSERT: aside
```
