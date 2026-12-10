# Render `{"post":{"on":false,"title":"t1"},"error":"Required"}`
```html
<form>
  <input
    name="on"
    title="Required"
    type="checkbox"
  />
  <input
    name="title"
    placeholder="Required"
    value="t1"
  />
</form>
<p>
  false t1
</p>
```

# Update
```js
const view = document.defaultView;
document.querySelector("[type=checkbox]").click();
const title = document.querySelector("[name=title]");
title.value = "typed";
title.dispatchEvent(new view.Event("input", { bubbles: true }));
```
```html
<form>
  <input
    checked=""
    name="on"
    title="Required"
    type="checkbox"
  />
  <input
    default-value="t1"
    name="title"
    placeholder="Required"
    value="typed"
  />
</form>
<p>
  true typed
</p>
```
## Change
```
UPDATE: p::text@0 "false" => "true"
UPDATE: p::text@5 "t1" => "typed"
```

# Update `{"post":{"on":true,"title":"t2"}}`
```html
<form>
  <input
    checked=""
    name="on"
    type="checkbox"
  />
  <input
    default-value="t1"
    name="title"
    value="typed"
  />
</form>
<p>
  true typed
</p>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[title] "Required" => null
UPDATE: form > input:nth-of-type(2)[placeholder] "Required" => null
```

# Update assertEdits
