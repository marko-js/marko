# Render `{"q":"a"}`
```html
<form>
  <input
    name="q"
    value="a"
  />
</form>
<p>
  a
</p>
```

# Update
```js
const el = document.querySelector("input");
el.value = "typed";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```
```html
<form>
  <input
    default-value="a"
    name="q"
    value="typed"
  />
</form>
<p>
  typed
</p>
```
## Change
```
UPDATE: p::text "a" => "typed"
```

# Update `{"q":"b","more":"more"}`
```html
<form>
  <input
    default-value="a"
    name="q"
    value="typed"
  />
  <input
    name="detail"
    value="more"
  />
  <input
    name="copy"
    value="typed"
  />
  <span>
    more
  </span>
</form>
<p>
  typed
</p>
```
## Change
```
INSERT: form > input:nth-of-type(2), form > input:nth-of-type(3), form > span
UPDATE: form > input:nth-of-type(2)[value] null => "more"
UPDATE: form > input:nth-of-type(3)[value] null => "typed"
```

# Update assertCreated
