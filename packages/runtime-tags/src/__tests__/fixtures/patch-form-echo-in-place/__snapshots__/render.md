# Render
```html
<form>
  <input
    name="title"
  />
  <textarea
    name="body"
  />
</form>
<span />
```

# Update
```js
const view = document.defaultView;
for (const el of document.querySelectorAll(
  "input, textarea",
)) {
  el.value = "typed " + el.name;
  el.dispatchEvent(new view.Event("input", { bubbles: true }));
}
```
```html
<form>
  <input
    name="title"
    value="typed title"
  />
  <textarea
    name="body"
  >
    typed body
  </textarea>
</form>
<span>
  typed body
</span>
```
## Change
```
UPDATE: span::text "" => "typed body"
```

# Update `{"values":{"title":"typed title","body":"typed body"},"error":"Too short"}`
```html
<form>
  <input
    name="title"
    value="typed title"
  />
  <textarea
    name="body"
  >
    typed body
  </textarea>
  <p>
    Too short
  </p>
</form>
<span>
  typed body
</span>
```
## Change
```
UPDATE: form > input[value] null => "typed title"
INSERT: form > p
```

# Update assertEcho
