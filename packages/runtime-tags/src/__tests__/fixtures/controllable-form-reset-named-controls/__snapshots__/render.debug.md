# Render
```html
<form
  id="edit"
>
  <input
    name="elements"
  />
  <input
    name="length"
  />
  <button
    type="reset"
  >
    Reset
  </button>
</form>
<input
  form="edit"
  name="note"
  value="initial"
/>
<p>
  initial
</p>
```

# Update
```js
const input = document.querySelector("[name=note]");
input.value = "edited";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form
  id="edit"
>
  <input
    name="elements"
  />
  <input
    name="length"
  />
  <button
    type="reset"
  >
    Reset
  </button>
</form>
<input
  default-value="initial"
  form="edit"
  name="note"
  value="edited"
/>
<p>
  edited
</p>
```
## Change
```
UPDATE: p::text "initial" => "edited"
```

# Update
```js
// jsdom does not let a control hide these, as browsers do.
const form = document.forms[0];
for (const name of ["elements", "length"])
  Object.defineProperty(form, name, {
    value: document.querySelector(`[name=${name}]`),
    configurable: true,
  });
document.querySelector("button").click();
```

# Update
```html
<form
  id="edit"
>
  <input
    name="elements"
  />
  <input
    name="length"
  />
  <button
    type="reset"
  >
    Reset
  </button>
</form>
<input
  form="edit"
  name="note"
  value="initial"
/>
<p>
  initial
</p>
```
## Change
```
UPDATE: p::text "edited" => "initial"
```
