# Render `{"show":false,"main":"m1","thread":{},"promise":{}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    name="main"
    value="m1"
  />
</form>
```

# Update `{"show":true,"main":"m2","thread":{"value":"r2"},"promise":{}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    name="main"
    value="m2"
  />
</form>
<b>
  own
</b>
```
## Change
```
UPDATE: form > input[value] "m1" => "m2"
INSERT: b
UPDATE: b::text " " => "own"
```

# Update afterFirst

# Update `{"show":true,"main":"m2","thread":{"value":"r2"},"promise":{}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    name="main"
    value="m2"
  />
</form>
<p>
  r2
</p>
<b>
  own
</b>
```
## Change
```
INSERT: p
```

# Update showsBody
