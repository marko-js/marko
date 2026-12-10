# Render `{"step":1,"main":"m1","note":"n1","thread":{}}`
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
<form
  action="/reply"
  method="POST"
>
  <input
    name="reply"
    value="r1"
  />
  <input
    name="note"
    value="n1"
  />
</form>
<form
  action="/static"
  method="POST"
>
  <input
    name="static"
  />
</form>
<p>
  1
</p>
```

# Update
```js
type(document, "main");
```

# Update `{"step":2,"main":"m2","note":"n1","thread":{"value":"r2"}}`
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
  2
</p>
```
## Change
```
REMOVE: form
REMOVE: form
UPDATE: form > input[value] "m1" => "m2"
UPDATE: p::text "1" => "2"
```

# Update
```js
shown("main", "m2");
type(document, "main", "main again");
```

# Update `{"step":2,"main":"m2","note":"n1","thread":{"value":"r2"}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    default-value="m2"
    name="main"
    value="main again"
  />
</form>
<form
  action="/reply"
  method="POST"
>
  <input
    default-value="r2"
    name="reply"
    value="r1"
  />
  <input
    name="note"
    value="n1"
  />
</form>
<form
  action="/static"
  method="POST"
>
  <input
    name="static"
  />
</form>
<p>
  2
</p>
```
## Change
```
INSERT: form:nth-of-type(2), form:nth-of-type(3)
```

# Update mainKept

# Update
```js
type(document, "reply");
type(document, "note");
```

# Update `{"step":3,"main":"m2","note":"n1","thread":{"value":"r3"}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    default-value="m2"
    name="main"
    value="main again"
  />
</form>
<p>
  3
</p>
```
## Change
```
REMOVE: form
REMOVE: form
UPDATE: p::text "2" => "3"
```

# Update replyHeld

# Update `{"step":3,"main":"m2","note":"n1","thread":{"value":"r3"}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    default-value="m2"
    name="main"
    value="main again"
  />
</form>
<form
  action="/reply"
  method="POST"
>
  <input
    name="reply"
    value="r3"
  />
  <input
    name="note"
    value="note typed"
  />
</form>
<form
  action="/static"
  method="POST"
>
  <input
    name="static"
  />
</form>
<p>
  3
</p>
```
## Change
```
INSERT: form:nth-of-type(2), form:nth-of-type(3)
UPDATE: form:nth-of-type(2) > input:nth-of-type(2)[value] "n1" => "note typed"
```

# Update replyReset

# Update
```js
type(document, "static");
```

# Update `{"step":4,"main":"m2","note":"n1","thread":{"value":"r4"}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    default-value="m2"
    name="main"
    value="main again"
  />
</form>
<p>
  4
</p>
```
## Change
```
REMOVE: form
REMOVE: form
UPDATE: p::text "3" => "4"
```

# Update staticHeld

# Update `{"step":4,"main":"m2","note":"n1","thread":{"value":"r4"}}`
```html
<form
  action="/main"
  method="POST"
>
  <input
    default-value="m2"
    name="main"
    value="main again"
  />
</form>
<form
  action="/reply"
  method="POST"
>
  <input
    default-value="r4"
    name="reply"
    value="r3"
  />
  <input
    name="note"
    value="note typed"
  />
</form>
<form
  action="/static"
  method="POST"
>
  <input
    name="static"
  />
</form>
<p>
  4
</p>
```
## Change
```
INSERT: form:nth-of-type(2), form:nth-of-type(3)
```

# Update staticReset
