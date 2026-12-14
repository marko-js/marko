# Render `{"show":false,"label":"a"}`
```html
<main />
```

# Update defineProbe

# Update `{"show":true,"label":"b"}`
```html
<main>
  <x-probe
    data-label="b"
    data-n="1"
  />
</main>
```
## Change
```
INSERT: main > x-probe
```
## Console
```
LOG "connected, data-label=b data-n=1"
```

# Update `{"show":true,"label":"c"}`
```html
<main>
  <x-probe
    data-label="c"
    data-n="1"
  />
</main>
```
## Change
```
UPDATE: main > x-probe[data-label] "b" => "c"
```

# Update `{"show":false,"label":"c"}`
```html
<main />
```
## Change
```
REMOVE: main > x-probe
```

# Update `{"show":true,"label":"d"}`
```html
<main>
  <x-probe
    data-label="d"
    data-n="1"
  />
</main>
```
## Change
```
INSERT: main > x-probe
```
## Console
```
LOG "connected, data-label=d data-n=1"
```
