# Render `{"plain":"p1","text":"t1"}`
```html
<button>
  open
</button>
<p>
  t1
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  open
</button>
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p1"
  />
  <input
    name="text"
    value="t1"
  />
  <button>
    save
  </button>
</form>
<p>
  t1
</p>
```
## Change
```
INSERT: form
UPDATE: form > input:nth-of-type(1)[value] null => "p1"
UPDATE: form > input:nth-of-type(2)[value] null => "t1"
```

# Update
```js
for (const name of ["plain", "text"]) {
  const el = field(document, name);
  el.value = name + " typed";
  el.dispatchEvent(
    new document.defaultView.Event("input", { bubbles: true }),
  );
}
```
```html
<button>
  open
</button>
<form
  action="/save"
  method="POST"
>
  <input
    default-value="p1"
    name="plain"
    value="plain typed"
  />
  <input
    default-value="t1"
    name="text"
    value="text typed"
  />
  <button>
    save
  </button>
</form>
<p>
  text typed
</p>
```
## Change
```
UPDATE: p::text "t1" => "text typed"
```

# Update `{"plain":"p2","text":"t1"}`
```html
<button>
  open
</button>
<form
  action="/save"
  method="POST"
>
  <input
    name="plain"
    value="p2"
  />
  <input
    name="text"
    value="text typed"
  />
  <button>
    save
  </button>
</form>
<p>
  text typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[value] "p1" => "p2"
UPDATE: form > input:nth-of-type(2)[value] "t1" => "text typed"
```

# Update assertShown
