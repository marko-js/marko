# Render `{"show":false,"main":"m1","thread":{}}`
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

# Update `{"show":true,"main":"m2","thread":{"value":"r2"}}`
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
```
## Change
```
UPDATE: form > input[value] "m1" => "m2"
```

# Update afterFirst

# Update `{"show":true,"main":"m2","thread":{"value":"r2"}}`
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
```
## Change
```
INSERT: p
```

# Update showsBody
